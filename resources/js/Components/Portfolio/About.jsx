import SectionTitle from './SectionTitle';

const GOALS = [
    'Earn an industry certification before graduating.',
    'Design databases and systems that real small businesses can use.',
    'Become a rich.',
];

export default function About() {
    return (
        <section id="about" className="scroll-mt-16 border-t border-stone-200 bg-stone-100 dark:border-stone-800 dark:bg-stone-900">
            <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 sm:px-6 md:grid-cols-3 md:gap-8 md:py-20 lg:gap-14 lg:px-8">
                <div className="mx-auto w-48 sm:w-56 md:w-full md:max-w-xs">
                    <img
                        src="/images/adrian.jpg"
                        alt="Illustrated monogram avatar with the initials AM"
                        width="400"
                        height="400"
                        className="aspect-square w-full rounded-2xl border-4 border-amber-700 object-cover dark:border-amber-400"
                    />
                </div>

                <div className="md:col-span-2">
                    <SectionTitle title="About me" />
                    <p className="mt-4 leading-relaxed">
                        I'm Adrian M. Mabanta and I'm 20 years old from Minienw West, Sta. Barbara, Pangasinan. I am an Information Technology (IT) student who is passionate about
                        learning technology and discovering new things in the digital world.
                    </p>
                    <p className="mt-4 leading-relaxed">
                        As an IT student, I am continuously improving my skills, solving problems, and gaining experience through different projects and activities.
                        I believe that learning takes time and effort, and I am always willing to learn from my mistakes.
                    </p>

                    <h3 className="mt-8 font-display text-xl font-semibold text-stone-900 dark:text-stone-50">My goals</h3>
                    <ul className="mt-3 space-y-2">
                        {GOALS.map((goal) => (
                            <li key={goal} className="flex gap-3">
                                <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-amber-700 dark:bg-amber-400" aria-hidden="true" />
                                {goal}
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    );
}
