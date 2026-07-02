// A component of the navigation bar.
// The amount of accessible links is dependent on if the user is a manager or agent.

import NavLinks from '@/app/ui/navigation/nav-links';
import { signOut } from '@/auth';

export default function Nav({ name }: any) {
    return (
                <div className="bg-indigo-600 text-white p-4 container mx-auto flex justify-between items-center">
                    <h1 className="text-xl font-bold">
                        {'Hello'.concat(name ? `, ${name}` : ``,`!`)}
                    </h1>
                    <div className="flex gap-4">
                        <NavLinks />
                        <form
                            action={async () => {
                            'use server';
                            await signOut({ redirectTo: '/' });
                            }}
                        >
                        <button className="px-4 py-2 rounded">
                            <div className="hidden md:block">Logout</div>
                        </button>
                        </form>
                    </div>
                </div>
    );
}