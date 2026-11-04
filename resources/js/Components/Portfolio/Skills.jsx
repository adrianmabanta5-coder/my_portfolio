import Card from './Card';
import SectionTitle from './SectionTitle';

// "learning: true" gets the dashed badge style.
const GROUPS = [
    {
        title: 'Front-end',
        skills: [['HTML5'], ['Tailwind CSS'], ['JavaScript']],
    },
    {
        title: 'Back-end & data',
        skills: [['ERD design'], ['SQL basics'] ],
    },
    {
        title: 'Soft skills',
        skills: [['Problem solving'], ['Teamwork'], ['Communication'], ['Time management', true]],
        wide: true,
    },
];

export default function Skills() {
    return (
        <section id="skills" className="scroll-mt-16">
            <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 md:py-20 lg:px-8">
                <SectionTitle title="Skills">
                    Grouped by what I use them for. "Learning"  means I'm still practicing it.
                </SectionTitle>

                <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {GROUPS.map((group) => (
                        <Card key={group.title} className={`p-6 ${group.wide ? 'md:col-span-2 lg:col-span-1' : ''}`}>
                            <h3 className="font-display text-xl font-semibold text-stone-900 dark:text-stone-50">{group.title}</h3>
                            <ul className="mt-4 flex flex-wrap gap-2">
                                {group.skills.map(([name, learning]) => (
                                    <li key={name} className={`skill-badge ${learning ? 'skill-badge-learning' : ''}`}>
                                        {name}
                                    </li>
                                ))}
                            </ul>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
}
