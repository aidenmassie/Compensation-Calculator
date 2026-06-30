import Link from 'next/link';

import { deletePayment } from '@/app/lib/actions';

export function CreateAgent() {
  return (
    <Link
      href="/compensation/management/create/"
      className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700"
    >
      <span className="">Add Agent</span>
    </Link>
  );
}

export function CreatePayment() {
  return (
    <Link
      href="/compensation/payment-log/create/"
      className="bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 font-semibold flex items-center gap-2"
    >
      <span className="text-xl">Add Payment</span>
    </Link>
  );
}

export function DeletePayment({ id } : { id: string}) {
  const deletePaymentWithId = deletePayment.bind(null, id);
  return (
    <form action={deletePaymentWithId}>
      <button type="submit" className="text-red-600 hover:text-red-800 font-semibold text-sm">
        Delete
      </button>
    </form>
  );
}