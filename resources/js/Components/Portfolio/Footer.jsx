import { Link, usePage } from '@inertiajs/react';

export default function Footer() {
    const { auth } = usePage().props;

    return (
        <footer className="border-t border-stone-200 dark:border-stone-800">
            <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-6 text-sm text-stone-600 dark:text-stone-400 sm:flex-row sm:px-6 lg:px-8">
                <p>&copy; {new Date().getFullYear()} Adrian Mabanta. Built with Laravel, Inertia, React and Tailwind CSS.</p>
                <div className="flex items-center gap-4">
                    <Link href={auth?.user ? route('projects.index') : route('login')} className="font-medium hover:underline">
                        {auth?.user ? 'Manage projects' : 'Admin login'}
                    </Link>
                    <a href="#home" className="font-medium text-amber-700 hover:underline dark:text-amber-400">Back to top</a>
                </div>
            </div>
        </footer>
    );
}
