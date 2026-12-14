import { describe, expect, it } from 'vitest';
import { takeChecklist } from '@/lib/remark-checklist';

interface N {
  type: string;
  value?: string;
  depth?: number;
  children?: N[];
}

const text = (value: string): N => ({ type: 'text', value });
const heading = (depth: number, value: string): N => ({ type: 'heading', depth, children: [text(value)] });
const item = (...children: N[]): N => ({ type: 'listItem', children: [{ type: 'paragraph', children }] });
const list = (...items: N[]): N => ({ type: 'list', children: items });

describe('takeChecklist', () => {
  it('takes the list that directly follows a checklist heading and removes both', () => {
    const tree: N = {
      type: 'root',
      children: [
        heading(2, 'Intro'),
        { type: 'paragraph', children: [text('Hello')] },
        heading(2, 'Checklist before you accept'),
        list(
          item(text('Read the '), { type: 'strong', children: [text('offer')] }),
          item(text('Ask about notice')),
        ),
        heading(2, 'Next'),
      ],
    };
    expect(takeChecklist(tree)).toEqual(['Read the offer', 'Ask about notice']);
    expect((tree.children ?? []).map((n) => n.type)).toEqual(['heading', 'paragraph', 'heading']);
  });

  it('invents nothing when there is no checklist section', () => {
    const tree: N = { type: 'root', children: [heading(2, 'Steps'), list(item(text('One')))] };
    expect(takeChecklist(tree)).toEqual([]);
    expect(tree.children).toHaveLength(2);
  });

  it('leaves a checklist heading alone when a paragraph sits between it and the list', () => {
    const tree: N = {
      type: 'root',
      children: [
        heading(2, 'A checklist'),
        { type: 'paragraph', children: [text('Intro')] },
        list(item(text('One'))),
      ],
    };
    expect(takeChecklist(tree)).toEqual([]);
    expect(tree.children).toHaveLength(3);
  });
});
