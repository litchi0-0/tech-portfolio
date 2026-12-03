import type { HighlighterCore } from 'shiki/core';

type LangImporter = () => Promise<{ default: unknown }>;

/** v1 用到的语言；未列出的回退到 typescript */
const LANG_IMPORTS: Record<string, LangImporter> = {
  tsx: () => import('shiki/langs/tsx.mjs'),
  ts: () => import('shiki/langs/typescript.mjs'),
  typescript: () => import('shiki/langs/typescript.mjs'),
  html: () => import('shiki/langs/html.mjs'),
  dart: () => import('shiki/langs/dart.mjs'),
  css: () => import('shiki/langs/css.mjs'),
  js: () => import('shiki/langs/javascript.mjs'),
  javascript: () => import('shiki/langs/javascript.mjs'),
};

let creating: Promise<HighlighterCore> | null = null;
const loadedLangs = new Set<string>();

async function ensure(lang: string): Promise<HighlighterCore> {
  if (!creating) {
    creating = (async () => {
      const [{ createHighlighterCore }, { createJavaScriptRegexEngine }, { default: theme }] =
        await Promise.all([
          import('shiki/core'),
          import('shiki/engine/javascript'),
          import('shiki/themes/github-light.mjs'),
        ]);
      return createHighlighterCore({
        themes: [theme as never],
        langs: [],
        engine: createJavaScriptRegexEngine(),
      });
    })();
  }
  const hl = await creating;
  if (!loadedLangs.has(lang)) {
    const importer = LANG_IMPORTS[lang] ?? LANG_IMPORTS.typescript;
    const { default: grammar } = await importer();
    await hl.loadLanguage(grammar as never);
    loadedLangs.add(lang);
  }
  return hl;
}

/** shiki 高亮；失败返回 null，由调用方降级为纯文本。懒加载，不进主包。 */
export async function highlight(code: string, lang: string): Promise<string | null> {
  try {
    const aliases: Record<string, string> = { wxml: 'html', wxss: 'css' };
    const target = aliases[lang] ?? lang;
    const hl = await ensure(target);
    return hl.codeToHtml(code, { lang: target, theme: 'github-light' });
  } catch {
    return null;
  }
}
