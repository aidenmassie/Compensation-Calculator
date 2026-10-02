import Link from 'next/link';

import { deleteBonusQualifier } from '@/app/lib/actions/bonus-qualifiers';
import { deletePayment } from '@/app/lib/actions/payments';

import { payoutAgent } from '@/app/lib/actions/agents';

export function CreateAgent() {
  return (
    <Link
      href="/compensation-calculator/management/agents/create/"
      className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700"
    >
      <span className="">Create Agent</span>
    </Link>
  );
}

export function CreatePayPeriod() {
  return (
    <Link
      href="/compensation-calculator/management/pay-periods/create/"
      className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700 whitespace-nowrap"
    >
      <span className="">Create Pay Period</span>
    </Link>
  );
}

export function CreatePayment() {
  return (
    <Link
      href="/compensation-calculator/payment-log/create/"
      className="bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 font-semibold flex items-center gap-2"
    >
      <span className="text-xl">Add Payment</span>
    </Link>
  );
}

export function CreateBonusQualifier() {
  return (
    <Link
      href='/compensation-calculator/bonus-pool/create/'
      className='bg-[#4a6c93] text-white px-4 py-2 rounded hover:bg-indigo-700'
    >
      <span>Set Qualifier</span>
    </Link>
  );
}

export function DeletePayment({ id }: { id: string }) {
  const deletePaymentWithId = deletePayment.bind(null, id);
  return (
    <form action={deletePaymentWithId}>
      <button type="submit" className="text-red-600 hover:text-red-800 font-semibold text-sm">
        Delete
      </button>
    </form>
  );
}

export function DeleteBonusQualifier({ id }: { id: string }) {
  const deleteBonusQualifierWithId = deleteBonusQualifier.bind(null, id);
  return (
    <form action={deleteBonusQualifierWithId}>
      <button type="submit" className="absolute top-2 right-2 text-red-500 hover:text-red-700 opacity-0 group-hover:opacity-100 transition-opacity">
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </form>
  );
}

export function PayoutAgent({ id, payout }: { id: string, payout: number }) {
  const payoutAgentWithId = payoutAgent.bind(null, id, payout);
  return (
    <form action={payoutAgentWithId}>
      <button
        type="submit"
        className="w-full bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 font-semibold"
      >
        Mark as Paid
      </button>
    </form>
  );
}