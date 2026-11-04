import { useEffect, useState } from 'react';
import ThemeToggle from './ThemeToggle';

const LINKS = [
    ['home', 'Home'],
    ['about', 'About'],
    ['skills', 'Skills'],
    ['projects', 'Projects'],
    ['journey', 'Journey'],
    ['contact', 'Contact'],
];

export default function Navbar() {
    const [open, setOpen] = useState(false);
    const [active, setActive] = useState('home');

    // Highlight the link of the section currently in the middle of the screen
    useEffect(() => {
        const sections = document.querySelectorAll('main section[id]');
        const observer = new IntersectionObserver(
            (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
            { rootMargin: '-45% 0px -50% 0px' }
        );
        sections.forEach((s) => observer.observe(s));
        return () => observer.disconnect();
    }, []);

    // Escape closes the mobile menu
    useEffect(() => {
        const onKey = (e) => e.key === 'Escape' && setOpen(false);
        document.addEventListener('keydown', onKey);
        return () => document.removeEventListener('keydown', onKey);
    }, []);

    return (
        <header className="sticky top-0 z-50 border-b border-stone-200 bg-stone-50/90 backdrop-blur dark:border-stone-800 dark:bg-stone-950/90">
            <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8" aria-label="Main navigation">
                <a href="#home" className="font-display text-xl font-bold text-stone-900 dark:text-stone-50">
                    adrian<span className="text-amber-700 dark:text-amber-400">.dev</span>
                </a>

                <ul className="hidden items-center gap-5 text-sm font-medium md:flex lg:gap-8">
                    {LINKS.map(([id, label]) => (
                        <li key={id}>
                            <a
                                href={`#${id}`}
                                className={`nav-link ${active === id ? 'is-active' : ''}`}
                                aria-current={active === id ? 'true' : undefined}
                            >
                                {label}
                            </a>
                        </li>
                    ))}
                </ul>

                <div className="flex items-center gap-2">
                    <ThemeToggle />
                    <button
                        type="button"
                        onClick={() => setOpen(!open)}
                        aria-label={open ? 'Close menu' : 'Open menu'}
                        aria-expanded={open}
                        aria-controls="mobile-menu"
                        className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-stone-300 text-stone-700 hover:bg-stone-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 dark:border-stone-700 dark:text-stone-200 dark:hover:bg-stone-800 md:hidden"
                    >
                        <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24" aria-hidden="true">
                            <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
                        </svg>
                    </button>
                </div>
            </nav>

            {open && (
                <div id="mobile-menu" className="border-t border-stone-200 bg-stone-50 dark:border-stone-800 dark:bg-stone-950 md:hidden">
                    <ul className="mx-auto flex max-w-6xl flex-col px-4 py-2 text-base font-medium sm:px-6">
                        {LINKS.map(([id, label]) => (
                            <li key={id}>
                                <a
                                    href={`#${id}`}
                                    onClick={() => setOpen(false)}
                                    className={`mobile-link ${active === id ? 'is-active' : ''}`}
                                >
                                    {label}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </header>
    );
}
