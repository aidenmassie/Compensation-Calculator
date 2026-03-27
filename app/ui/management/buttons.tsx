import Link from 'next/link';

export function CreateAgent() {
  return (
    <Link
      href="/management/create/"
      className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700"
    >
      <span className="">Add Agent</span>
    </Link>
  );
}