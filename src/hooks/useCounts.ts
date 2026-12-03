import { useEffect, useSyncExternalStore } from 'react';
import { fetchCounts, reportCopy as apiReportCopy, reportView as apiReportView } from '../api/patterns';

export interface CountStat {
  codeCopies: number;
  promptCopies: number;
  views: number;
}

export type CountKind = 'code' | 'prompt';
type CountField = keyof CountStat;

const ZERO: CountStat = { codeCopies: 0, promptCopies: 0, views: 0 };
const DEDUPE_MS = 60_000;
const confirmed = new Map<string, CountStat>();
const pendingWrites = new Map<string, Set<CountField>>();
const fetchedAt = new Map<string, number>();
const lastSentAt = new Map<string, number>();
const listeners = new Set<() => void>();
const queued = new Set<string>();
let snapshot = new Map<string, CountStat>();
let timer: ReturnType<typeof setTimeout> | undefined;

function publish(keys: string[]) {
  const next = new Map(snapshot);
  for (const key of keys) {
    const stat = { ...readCount(confirmed, key) };
    for (const field of pendingWrites.get(key) ?? []) stat[field]++;
    next.set(key, stat);
  }
  snapshot = next;
  listeners.forEach((notify) => notify());
}

function subscribe(notify: () => void) {
  listeners.add(notify);
  return () => { listeners.delete(notify); };
}

function getSnapshot() {
  return snapshot;
}

function merge(key: string, stat: CountStat) {
  const previous = readCount(confirmed, key);
  // 浏览与两种复制可能同时返回，较早的响应不能覆盖已确认的增量。
  confirmed.set(key, {
    codeCopies: Math.max(previous.codeCopies, stat.codeCopies),
    promptCopies: Math.max(previous.promptCopies, stat.promptCopies),
    views: Math.max(previous.views, stat.views),
  });
}

async function load(keys: string[]) {
  const data = await fetchCounts(keys);
  if (!data) return;
  for (const key of keys) {
    const stat = data[key];
    if (stat && !pendingWrites.has(key)) merge(key, stat);
  }
  publish(keys);
}

function flush() {
  timer = undefined;
  const now = Date.now();
  const keys = [...queued].filter((key) => now - (fetchedAt.get(key) ?? -Infinity) >= DEDUPE_MS);
  queued.clear();
  for (const key of keys) fetchedAt.set(key, now);
  for (let i = 0; i < keys.length; i += 200) void load(keys.slice(i, i + 200));
}

export function useCounts(keys: string[]) {
  const batchKey = [...keys].sort().join(',');
  useEffect(() => {
    if (!batchKey) return;
    for (const key of batchKey.split(',')) queued.add(key);
    timer ??= setTimeout(flush, 80);
  }, [batchKey]);
  return useSyncExternalStore(subscribe, getSnapshot);
}

async function record(key: string, field: CountField, send: () => Promise<CountStat | null>) {
  const dedupeKey = `${key}:${field}`;
  const now = Date.now();
  if (now - (lastSentAt.get(dedupeKey) ?? -Infinity) < DEDUPE_MS) return;
  const pending = pendingWrites.get(key) ?? new Set<CountField>();
  if (pending.has(field)) return;
  lastSentAt.set(dedupeKey, now);
  pending.add(field);
  pendingWrites.set(key, pending);
  publish([key]);

  const stat = await send();
  pending.delete(field);
  if (!pending.size) pendingWrites.delete(key);
  if (stat) {
    // 仅合并此次操作的字段，避免把其他进行中的操作显示两次。
    const previous = readCount(confirmed, key);
    confirmed.set(key, { ...previous, [field]: Math.max(previous[field], stat[field]) });
  }
  publish([key]);
}

export function reportCopy(key: string, kind: CountKind) {
  void record(key, kind === 'code' ? 'codeCopies' : 'promptCopies', () => apiReportCopy(key, kind));
}

export function reportView(key: string) {
  void record(key, 'views', () => apiReportView(key));
}

export function readCount(map: ReadonlyMap<string, CountStat>, key: string): CountStat {
  return map.get(key) ?? ZERO;
}

export function totalCopies(stat: CountStat): number {
  return stat.codeCopies + stat.promptCopies;
}
