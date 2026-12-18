import { getPosts, legacyUrl } from '../lib/posts';

// Cloudflare の _redirects を生成する。
// _ で始まるファイルは Astro のルーティング対象外なので、動的ルートで出力している
export function getStaticPaths() {
  return [{ params: { file: '_redirects' } }];
}

// 古い URL から新しい URL への恒久リダイレクト
export async function GET() {
  const posts = (await getPosts()).filter((post) => !post.isLink);
  const rules = [
    // プロフィールはトップページにまとめた。末尾スラッシュ付きは Jekyll / GitHub Pages 時代の URL
    ['/profile', '/#profile'],
    ['/profile/', '/#profile'],
    // Jekyll / GitHub Pages 時代の URL
    ...['posts', 'tags', 'search'].map((page) => [`/${page}/`, `/${page}`]),
    ...posts.map((post) => [legacyUrl(post), post.url]),
  ];
  const body = rules.map(([from, to]) => `${from} ${to} 301`).join('\n') + '\n';
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
