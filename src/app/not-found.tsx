import Link from "next/link";

export default function NotFound() {
  return <section className="panel"><h1>Week not found</h1><p>The demo cycle runs from week 1 to week 12.</p><Link className="text-link" href="/">Back to cycle overview</Link></section>;
}
