'use client'

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import clsx from 'clsx';

const links = [
    {name: 'Management', href: '/management'},
    {name: 'Dashboard', href: '/dashboard'},
    {name: 'Reports', href: '/reports'},
    {name: 'Bonus Pool', href: '/bonus-pool'},
    {name: 'Payment Log', href: '/payment-log'},
    {name: 'Reserve Payouts', href: '/reserve-payouts'}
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