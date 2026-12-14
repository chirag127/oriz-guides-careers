// Remark plugin: moves a post's own checklist (a "checklist" heading directly followed by a list) out of the
// body and into frontmatter data, so the kit GuideLayout can show it once with tick boxes. Nothing is invented:
// when a post has no such section, the checklist stays empty and the body is untouched.
interface MdNode {
  type: string;
  value?: string;
  depth?: number;
  children?: MdNode[];
}

interface FileLike {
  data: { astro?: { frontmatter?: Record<string, unknown> } };
}

const CHECKLIST_HEADING = /check-?\s?list/i;

function nodeText(node: MdNode): string {
  if (node.type === 'break') return ' ';
  if (typeof node.value === 'string' && node.type !== 'html') return node.value;
  return (node.children ?? []).map(nodeText).join('');
}

function itemText(item: MdNode): string {
  return (item.children ?? [])
    .filter((child) => child.type !== 'list')
    .map(nodeText)
    .join(' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Removes the first checklist heading and its list from the tree and returns the plain-text items. */
export function takeChecklist(tree: MdNode): string[] {
  const nodes = tree.children ?? [];
  for (let i = 0; i < nodes.length - 1; i += 1) {
    const heading = nodes[i];
    const list = nodes[i + 1];
    if (heading?.type !== 'heading' || heading.depth !== 2) continue;
    if (!CHECKLIST_HEADING.test(nodeText(heading)) || list?.type !== 'list') continue;
    const items = (list.children ?? []).map(itemText).filter(Boolean);
    if (items.length === 0) continue;
    nodes.splice(i, 2);
    return items;
  }
  return [];
}

export function remarkChecklist() {
  return (tree: MdNode, file: FileLike): void => {
    file.data.astro = file.data.astro ?? {};
    const astro = file.data.astro;
    astro.frontmatter = astro.frontmatter ?? {};
    const frontmatter = astro.frontmatter;
    frontmatter.checklist = takeChecklist(tree);
  };
}
