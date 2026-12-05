import { Code } from './Code';

export function SectionHead({ id, title, children, code }: { id: string; title: string; children?: React.ReactNode; code: string }) {
  return (
    <div className="section__head grid">
      <Code text={code} />
      <h2 className="t-h2" id={id}>{title}</h2>
      {children ? <p className="t-body">{children}</p> : null}
    </div>
  );
}
