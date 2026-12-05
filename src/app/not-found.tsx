import Link from 'next/link';
import { Code } from '@/components/archive/Code';

export default function NotFound() {
  return (
    <main className="wrap" style={{ minHeight: '100svh', display: 'grid', alignContent: 'center', gap: 24 }}>
      <Code text="SOS" />
      <h1 className="t-h2">Nothing is filed here</h1>
      <p className="t-body">The page you asked for is not in the archive.</p>
      <p><Link className="btn" href="/">Back to the work</Link></p>
    </main>
  );
}
