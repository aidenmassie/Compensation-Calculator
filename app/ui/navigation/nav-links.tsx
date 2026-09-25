// A component that displays links a manager user can access.

'use client'

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import clsx from 'clsx';

const links = [
  {name: 'Management', href: '/compensation-calculator/management/'},
  {name: 'Dashboard', href: '/compensation-calculator/dashboard'},
  {name: 'Reports', href: '/compensation-calculator/reports'},
  {name: 'Bonus Pool', href: '/compensation-calculator/bonus-pool'},
  {name: 'Payment Log', href: '/compensation-calculator/payment-log'},
  {name: 'Reserve Payouts', href: '/compensation-calculator/reserve-payouts'},
];

export default function NavLinks() {
  const pathname = usePathname();

  return (
    <>
      {links.map((link) => {
        return (
          <Link
            key={link.name}
            href={link.href}
            className={clsx(
              'px-4 py-2 rounded hover:font-bold hover:bg-[#101b30]',
              {
                'bg-[#101b30] font-bold': pathname === link.href,
              },
            )}
          >
          <p className="hidden md:block">{link.name}</p>
          </Link>
        );
      })}
    </>
  );
}