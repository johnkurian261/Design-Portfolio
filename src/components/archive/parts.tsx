import { Code } from './Code';

/** The pieces every work entry shares: its catalogue number, facts, tools and title. */
export function No({ n }: { n: string }) {
  return (
    <p className="entry__no t-num" aria-hidden="true">
      {n}
      <Code text={n} />
    </p>
  );
}

export function Facts({ items }: { items: [string, string][] }) {
  return (
    <dl className="entry__facts">
      {items.map(([k, v]) => (
        <div key={k}>
          <dt>{k}</dt>
          <dd>{v}</dd>
        </div>
      ))}
    </dl>
  );
}

export function Tools({ list }: { list: string[] }) {
  return (
    <ul className="tools" aria-label="Tools">
      {list.map((t) => <li key={t}>{t}</li>)}
    </ul>
  );
}

export function Title({ title, year, sub, id }: { title: string; year: string; sub: string; id?: string }) {
  return (
    <>
      <p className="caption">{year}, {sub}</p>
      <div className="entry__title">
        <h3 className="t-h3" id={id}>{title}</h3>
      </div>
    </>
  );
}
