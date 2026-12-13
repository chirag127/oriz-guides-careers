// Build-time remark plugins for post bodies: link mapping and Mermaid fences.
import { resolveHref } from './links.ts';
import { getAllPosts } from './posts.ts';
import { BASE_PATH } from './site.ts';

interface MdNode {
  type: string;
  value?: string;
  lang?: string | null;
  url?: string;
  name?: string;
  attributes?: { type: 'mdxJsxAttribute'; name: string; value: string }[];
  children?: MdNode[];
  data?: { hProperties?: Record<string, string> };
}

function walk(node: MdNode, fn: (node: MdNode, parent: MdNode | undefined, index: number) => void): void {
  const children = node.children;
  if (!children) return;
  for (let i = 0; i < children.length; i += 1) {
    const child = children[i];
    if (!child) continue;
    fn(child, node, i);
    walk(child, fn);
  }
}

/**
 * Posts link to each other as /blog/<slug>/. Map each link to this hub (with the base path), to the hub that
 * owns the slug, or leave it alone when it is external. An unknown /blog/ link fails the build.
 */
export function remarkBlogLinks() {
  return (tree: unknown): void => {
    const localSlugs = new Set(getAllPosts().map((post) => post.slug));
    walk(tree as MdNode, (node) => {
      if (node.type !== 'link' || !node.url) return;
      const target = resolveHref(node.url, localSlugs);
      if (target.kind === 'unknown') throw new Error(`Unknown link target "${node.url}"`);
      if (target.kind === 'local') {
        node.url = target.href.startsWith('#') ? target.href : `${BASE_PATH}${target.href}`;
      } else {
        node.url = target.href;
        if (target.kind === 'external') node.data = { hProperties: { rel: 'noopener' } };
      }
    });
  };
}

/** ```mermaid fences become <Mermaid chart="..."/>. The diagram source stays in the HTML. */
export function remarkMermaid() {
  return (tree: unknown): void => {
    walk(tree as MdNode, (node, parent, index) => {
      if (node.type !== 'code' || node.lang !== 'mermaid' || !parent?.children) return;
      parent.children[index] = {
        type: 'mdxJsxFlowElement',
        name: 'Mermaid',
        attributes: [{ type: 'mdxJsxAttribute', name: 'chart', value: node.value ?? '' }],
        children: [],
      };
    });
  };
}
