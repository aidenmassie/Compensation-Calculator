import NavLinks from '@/app/ui/navigation/nav-links';

export default function Nav({ name }: any) {
    return (
                <div className="bg-indigo-600 text-white p-4 container mx-auto flex justify-between items-center">
                    <h1 className="text-xl font-bold">
                        {'Hello'.concat(name ? `, ${name}` : ``,`!`)}
                    </h1>
                    <div className="flex gap-4">
                        <NavLinks />
                    </div>
                </div>
    );
}