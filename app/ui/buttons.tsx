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

export function CreatePayment() {
  return (
    <Link
      href="/payment-log/create/"
      className="bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 font-semibold flex items-center gap-2"
    >
      <span className="text-xl">Add Payment</span>
    </Link>
  );
}