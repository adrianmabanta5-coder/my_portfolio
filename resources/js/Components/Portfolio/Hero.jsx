import { useEffect, useState } from 'react';

const PHRASES = [
    'Tailwind CSS and responsive layouts',
    'Laravel, Inertia and React',
    'database design and SQL',
    'Git and GitHub workflows',
];

// Typing animation for the hero terminal.
function useTyping(phrases) {
    const reduced = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const [text, setText] = useState(reduced ? phrases[0] : '');

    useEffect(() => {
        if (reduced) return;
        let phraseIndex = 0;
        let charIndex = 0;
        let deleting = false;
        let timer;

        const tick = () => {
            const phrase = phrases[phraseIndex];
            charIndex += deleting ? -1 : 1;
            setText(phrase.slice(0, charIndex));

            let delay = deleting ? 35 : 70;
            if (!deleting && charIndex === phrase.length) {
                deleting = true;
                delay = 1600;
            } else if (deleting && charIndex === 0) {
                deleting = false;
                phraseIndex = (phraseIndex + 1) % phrases.length;
                delay = 400;
            }
            timer = setTimeout(tick, delay);
        };
        tick();
        return () => clearTimeout(timer);
    }, []);

    return text;
}

export default function Hero() {
    const typed = useTyping(PHRASES);

    return (
        <section id="home" className="scroll-mt-16">
            <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-2 lg:gap-12 lg:px-8 lg:py-28">
                <div>
                    <p className="font-mono text-sm text-amber-700 dark:text-amber-400">Hello, world. I'm</p>
                    <h1 className="mt-3 font-display text-4xl font-bold leading-tight text-stone-900 dark:text-stone-50 sm:text-5xl lg:text-6xl">
                        Adrian Mabanta
                    </h1>
                    <p className="mt-4 text-lg text-stone-600 dark:text-stone-300 sm:text-xl">
                        Adrian Mabanta | Aspiring IT Professional
                    </p>
                    <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                        <a href="#projects" className="inline-flex items-center justify-center rounded-md bg-amber-700 px-6 py-3 font-semibold text-white hover:bg-amber-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 focus-visible:ring-offset-2 dark:bg-amber-400 dark:text-stone-950 dark:hover:bg-amber-300 dark:focus-visible:ring-offset-stone-950">
                            See my projects
                        </a>
                        <a href="#contact" className="inline-flex items-center justify-center rounded-md border border-stone-400 px-6 py-3 font-semibold text-stone-800 hover:bg-stone-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 focus-visible:ring-offset-2 dark:border-stone-600 dark:text-stone-100 dark:hover:bg-stone-800 dark:focus-visible:ring-offset-stone-950">
                            Get in touch
                        </a>
                    </div>
                </div>

                <div className="overflow-hidden rounded-xl border border-stone-300 bg-stone-900 shadow-lg dark:border-stone-700" aria-label="Terminal showing what I am currently learning">
                    <div className="flex items-center gap-2 border-b border-stone-700 px-4 py-3">
                        <span className="h-3 w-3 rounded-full bg-amber-400" aria-hidden="true" />
                        <span className="h-3 w-3 rounded-full bg-stone-500" aria-hidden="true" />
                        <span className="h-3 w-3 rounded-full bg-teal-500" aria-hidden="true" />
                        <span className="ml-2 font-mono text-xs text-stone-400">~/now-compiling</span>
                    </div>
                    <div className="space-y-2 p-5 font-mono text-sm text-stone-200 sm:text-base">
                        <p><span className="text-teal-400">$</span> whoami</p>
                        <p className="text-stone-300">adrian, student &amp; builder</p>
                        <p><span className="text-teal-400">$</span> now --learning</p>
                        <p className="min-h-[1.75rem]">
                            <span className="text-amber-300">{typed}</span>
                            <span className="typing-cursor text-amber-300" aria-hidden="true">|</span>
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}
