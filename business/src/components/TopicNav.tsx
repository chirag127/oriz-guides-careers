import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@chirag127/oriz-shell/ui/accordion';
import { Button } from '@chirag127/oriz-shell/ui/button';
import { Separator } from '@chirag127/oriz-shell/ui/separator';

export interface TopicLink {
  title: string;
  href: string;
}
export interface TopicGroup {
  title: string;
  href: string;
  subs: TopicLink[];
}
interface TopicNavProps {
  groups: TopicGroup[];
  current: string;
  home: string;
  glossary: string;
  hubs: string;
}

const linkClass = 'h-auto w-full justify-start py-1.5 text-left whitespace-normal';

function NavLink({ href, current, children }: { href: string; current: string; children: string }) {
  const active = current === href;
  return (
    <Button asChild variant={active ? 'default' : 'ghost'} size="sm" className={linkClass}>
      <a href={href} aria-current={active ? 'page' : undefined}>
        {children}
      </a>
    </Button>
  );
}

/** The topic tree: one accordion item per category, open on the category being read. */
export function TopicNav({ groups, current, home, glossary, hubs }: TopicNavProps) {
  const open = groups.filter((g) => current.startsWith(g.href)).map((g) => g.href);
  return (
    <nav aria-label="Business blog topics" className="grid gap-1">
      <NavLink href={home} current={current}>
        Business blog home
      </NavLink>
      <Accordion type="multiple" defaultValue={open}>
        {groups.map((group) => (
          <AccordionItem key={group.href} value={group.href}>
            <AccordionTrigger className="px-2 py-2">{group.title}</AccordionTrigger>
            <AccordionContent className="ml-2 grid gap-0.5 border-l pl-2">
              <NavLink href={group.href} current={current}>{`All ${group.title} guides`}</NavLink>
              {group.subs.map((sub) => (
                <NavLink key={sub.href} href={sub.href} current={current}>
                  {sub.title}
                </NavLink>
              ))}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
      <Separator className="my-1" />
      <NavLink href={glossary} current={current}>
        Glossary
      </NavLink>
      <NavLink href={hubs} current={current}>
        All blog hubs
      </NavLink>
    </nav>
  );
}

/** Phone version: the same tree behind one accordion row. */
export function BrowseTopics(props: TopicNavProps) {
  return (
    <Accordion type="single" collapsible className="no-print mb-4 rounded-lg border bg-card px-3 lg:hidden">
      <AccordionItem value="topics">
        <AccordionTrigger>Browse topics</AccordionTrigger>
        <AccordionContent>
          <TopicNav {...props} />
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}

interface TocProps {
  items: { slug: string; text: string }[];
}

/** Phone and tablet table of contents for a post. */
export function MobileToc({ items }: TocProps) {
  return (
    <Accordion
      type="single"
      collapsible
      defaultValue="toc"
      className="no-print my-6 max-w-3xl rounded-lg border bg-card px-4 xl:hidden"
    >
      <AccordionItem value="toc">
        <AccordionTrigger className="font-semibold">Contents</AccordionTrigger>
        <AccordionContent>
          <ol className="grid list-decimal gap-1 pl-5 text-sm">
            {items.map((h) => (
              <li key={h.slug}>
                <a href={`#${h.slug}`} className="text-muted-foreground hover:text-foreground hover:underline">
                  {h.text}
                </a>
              </li>
            ))}
          </ol>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}
