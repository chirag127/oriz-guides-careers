// Remark plugin: resolves links written inside posts at build time. Posts link to each other as
// /blog/<slug>/. Known slugs become /blog/careers/<slug>/, other hubs go to oriz.in, and a link to a post
// that is not written yet becomes plain text with a title, never a 404.
import { resolveLink } from './links.ts';
import { BASE_PATH } from './site.ts';

interface Node {
  type: string;
  url?: string;
  name?: string;
  attributes?: { type: string; name: string; value: string }[];
  children?: Node[];
}

function walk(node: Node): void {
  const children = node.children;
  if (!children) return;
  for (let i = 0; i < children.length; i += 1) {
    const child = children[i];
    if (!child) continue;
    if (child.type === 'link' && typeof child.url === 'string') {
      const link = resolveLink(child.url);
      if (link.kind === 'internal') child.url = `${BASE_PATH}${link.href}`;
      else if (link.kind === 'external') child.url = link.href;
      else if (link.kind === 'missing') {
        children[i] = {
          type: 'mdxJsxTextElement',
          name: 'span',
          attributes: [{ type: 'mdxJsxAttribute', name: 'title', value: 'Guide coming soon' }],
          children: child.children ?? [],
        };
        continue;
      }
    }
    walk(child);
  }
}

export function remarkLinks() {
  return (tree: Node): void => walk(tree);
}
