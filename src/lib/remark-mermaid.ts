// Remark plugin: turns ```mermaid code blocks into <Mermaid chart="..." /> MDX elements.
interface Node {
  type: string;
  lang?: string | null;
  value?: string;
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
    if (child.type === 'code' && child.lang === 'mermaid') {
      children[i] = {
        type: 'mdxJsxFlowElement',
        name: 'Mermaid',
        attributes: [{ type: 'mdxJsxAttribute', name: 'chart', value: child.value ?? '' }],
        children: [],
      };
    } else {
      walk(child);
    }
  }
}

export function remarkMermaid() {
  return (tree: Node): void => walk(tree);
}
