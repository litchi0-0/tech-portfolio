/** 后端统一响应包装：{ code, message, data }，成功 code = 200 */
interface ApiResponse<T> {
  code: number;
  message: string;
  data: T;
}

export interface PatternStatResponse {
  key: string;
  codeCopies: number;
  promptCopies: number;
  views: number;
}

const APP_KEY = 'impl_lib_web_2026';
const BASE = '/api/patterns';

/**
 * 基础请求：统一携带 X-App-Key。
 * 任何失败（网络错误 / HTTP 非 2xx / code !== 200）都返回 null，
 * 由调用方静默降级：计数显示 0，不阻塞页面，不弹错误。
 */
async function request<T>(path: string, init?: RequestInit): Promise<T | null> {
  try {
    const res = await fetch(`${BASE}${path}`, {
      ...init,
      signal: AbortSignal.timeout(5_000),
      headers: {
        'X-App-Key': APP_KEY,
        ...(init?.headers ?? {}),
      },
    });
    if (!res.ok) return null;
    const json = (await res.json()) as ApiResponse<T>;
    if (json.code !== 200) return null;
    return json.data;
  } catch {
    return null;
  }
}

/** 批量取计数；未入库的 key 后端返回全 0。失败返回 null。 */
export async function fetchCounts(
  keys: string[],
): Promise<Record<string, PatternStatResponse> | null> {
  if (keys.length === 0) return {};
  const query = keys.map((k) => encodeURIComponent(k)).join(',');
  return request<Record<string, PatternStatResponse>>(`/counts?keys=${query}`);
}

/** 计一次复制。失败返回 null。 */
export function reportCopy(
  key: string,
  kind: 'code' | 'prompt',
): Promise<PatternStatResponse | null> {
  return request<PatternStatResponse>(`/${key}/copy`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ kind }),
  });
}

/** 计一次浏览。失败返回 null。 */
export function reportView(key: string): Promise<PatternStatResponse | null> {
  return request<PatternStatResponse>(`/${key}/view`, { method: 'POST' });
}
