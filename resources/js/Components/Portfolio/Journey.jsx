import SectionTitle from './SectionTitle';

// Replace these placeholders with your real background.
const ENTRIES = [
    {
        date: '2023 – Present',
        title: 'Bachelor of Science in Information Technology',
        place: 'Urdaneta City university, Philippines',
        text: 'Coursework in web development, systems analysis and design.',
    },
    {
        date: '2017 – 2022',
        title: 'Senior High School',
        place: 'Minien National High School',
        text: 'I.C.T',
        text: 'Consistent with honors',
        },    {
        date: '2011 - 2017',
        title: 'Elementary School',
        place: 'Minien-Tebag Elementary School',
    },
];

export default function Journey() {
    return (
        <section id="journey" className="scroll-mt-16">
            <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 md:py-20 lg:px-8">
                <SectionTitle title="Education & experience" />

                <ol className="mt-10 space-y-8 border-l-2 border-amber-700 pl-6 dark:border-amber-400 sm:pl-8">
                    {ENTRIES.map((entry) => (
                        <li key={entry.title} className="relative">
                            <span className="absolute -left-[1.95rem] top-1.5 h-3 w-3 rounded-full bg-amber-700 ring-4 ring-stone-50 dark:bg-amber-400 dark:ring-stone-950 sm:-left-[2.45rem]" aria-hidden="true" />
                            <article>
                                <p className="font-mono text-sm text-amber-700 dark:text-amber-400">{entry.date}</p>
                                <h3 className="mt-1 font-display text-xl font-semibold text-stone-900 dark:text-stone-50">{entry.title}</h3>
                                <p className="text-stone-600 dark:text-stone-400">{entry.place}</p>
                                <p className="mt-2 leading-relaxed">{entry.text}</p>
                            </article>
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    );
}
