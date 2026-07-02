// A component that displays links a manager user can access.

'use client'

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import clsx from 'clsx';

const links = [
  {name: 'Management', href: '/compensation/management'},
  {name: 'Dashboard', href: '/compensation/dashboard'},
  {name: 'Reports', href: '/compensation/reports'},
  {name: 'Bonus Pool', href: '/compensation/bonus-pool'},
  {name: 'Payment Log', href: '/compensation/payment-log'},
  {name: 'Reserve Payouts', href: '/compensation/reserve-payouts'},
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
                "px-4 py-2 rounded",
                {
                    'bg-indigo-700': pathname === link.href,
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