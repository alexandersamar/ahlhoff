import { Children, Fragment, isValidElement, type HTMLAttributes, type ReactNode } from "react";

const isTag = (node: ReactNode, tag: "h2" | "h3") => isValidElement(node) && node.type === tag;

/**
 * Long-form text in the site's prose style (`.prose-site`, globals.css), spaced with flex gaps instead of margins.
 * The children (plain h2 / h3 / p / ul / … elements) are grouped: one section per H2 (sections 60 apart, 40 on the
 * 660 step and phones), inside a section the blocks 20 apart (also heading → text) and 30 before each H3, which starts
 * a sub-group. `before` puts extra items (inline CTAs) in front of section n (0 = the first H2), spaced like a section.
 * `tightH3`: H3 → its text 10 instead of 20 (Datenschutz, client's pick); the blocks under it stay 20 apart.
 */
export default function Prose({
  children,
  className = "",
  before = {},
  tightH3 = false,
  ...rest
}: {
  children: ReactNode;
  className?: string;
  before?: Record<number, ReactNode>;
  tightH3?: boolean;
} & Omit<HTMLAttributes<HTMLDivElement>, "children" | "className">) {
  const intro: ReactNode[] = [];
  const sections: ReactNode[][] = [];
  for (const node of Children.toArray(children)) {
    if (isTag(node, "h2")) sections.push([node]);
    else (sections.length ? sections[sections.length - 1] : intro).push(node);
  }

  return (
    <div className={`prose-site flex flex-col gap-10 lg:gap-[60px] ${className}`} {...rest}>
      {intro.length > 0 && <Flow nodes={intro} tightH3={tightH3} />}
      {sections.map((nodes, k) => (
        <Fragment key={k}>
          {before[k]}
          <Flow nodes={nodes} tightH3={tightH3} />
        </Fragment>
      ))}
    </div>
  );
}

/** one section: blocks 20 apart, 30 before each H3; an H2 directly followed by an H3 keeps the 20 after the H2 */
function Flow({ nodes, tightH3 }: { nodes: ReactNode[]; tightH3: boolean }) {
  const groups: ReactNode[][] = [[]];
  for (const node of nodes) {
    if (isTag(node, "h3")) groups.push([node]);
    else groups[groups.length - 1].push(node);
  }
  const [head, ...subs] = groups;
  const group = (g: ReactNode[], key: number) =>
    tightH3 && isTag(g[0], "h3") && g.length > 1 ? (
      <div key={key} className="flex flex-col gap-[10px]">
        {g[0]}
        <div className="flex flex-col gap-5">{g.slice(1)}</div>
      </div>
    ) : (
      <div key={key} className="flex flex-col gap-5">
        {g}
      </div>
    );
  if (!subs.length) return group(head, 0);
  if (head.length === 1 && isTag(head[0], "h2"))
    return (
      <div className="flex flex-col gap-5">
        {head[0]}
        <div className="flex flex-col gap-[30px]">{subs.map((g, i) => group(g, i))}</div>
      </div>
    );
  return (
    <div className="flex flex-col gap-[30px]">
      {head.length > 0 && group(head, -1)}
      {subs.map((g, i) => group(g, i))}
    </div>
  );
}
