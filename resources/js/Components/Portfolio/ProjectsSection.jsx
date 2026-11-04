import { useRef, useState } from 'react';
import SectionTitle from './SectionTitle';

const FILTERS = [
    ['all', 'All'],
    ['web', 'Web'],
    ['design', 'Design'],
    ['data', 'Data'],
];

// Public Projects section. The "projects" prop comes from the database (PortfolioController).
export default function ProjectsSection({ projects }) {
    const [filter, setFilter] = useState('all');
    const [selected, setSelected] = useState(null);
    const dialogRef = useRef(null);

    const visible = filter === 'all' ? projects : projects.filter((p) => p.category === filter);

    function openDetails(project) {
        setSelected(project);
        dialogRef.current?.showModal();
    }

    function closeDetails() {
        dialogRef.current?.close();
    }

    return (
        <section id="projects" className="scroll-mt-16 border-t border-stone-200 bg-stone-100 dark:border-stone-800 dark:bg-stone-900">
            <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 md:py-20 lg:px-8">
                <SectionTitle title="Projects">School activities and personal builds. Select a card for details.</SectionTitle>

                <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Filter projects by category">
                    {FILTERS.map(([value, label]) => (
                        <button
                            key={value}
                            type="button"
                            onClick={() => setFilter(value)}
                            aria-pressed={filter === value}
                            className="filter-btn"
                        >
                            {label}
                        </button>
                    ))}
                </div>

                <p className="sr-only" aria-live="polite">
                    Showing {visible.length} {visible.length === 1 ? 'project' : 'projects'}
                </p>

                {visible.length === 0 ? (
                    <p className="mt-8 rounded-xl border border-dashed border-stone-400 p-8 text-center dark:border-stone-600">
                        No projects in this category yet.
                    </p>
                ) : (
                    <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {visible.map((project) => (
                            <article key={project.id} className="flex flex-col overflow-hidden rounded-xl border border-stone-200 bg-white dark:border-stone-800 dark:bg-stone-950">
                                {project.image_url ? (
                                    <img
                                        src={project.image_url}
                                        alt={`Preview image for ${project.title}`}
                                        width="640"
                                        height="400"
                                        loading="lazy"
                                        className="aspect-[16/10] w-full object-cover"
                                    />
                                ) : (
                                    <div className="flex aspect-[16/10] w-full items-center justify-center bg-stone-200 font-mono text-sm text-stone-600 dark:bg-stone-800 dark:text-stone-300" role="img" aria-label={`No image for ${project.title}`}>
                                        No image
                                    </div>
                                )}
                                <div className="flex flex-1 flex-col p-5">
                                    <h3 className="font-display text-xl font-semibold text-stone-900 dark:text-stone-50">{project.title}</h3>
                                    <p className="mt-2 flex-1 text-sm leading-relaxed">{project.description}</p>
                                    <ul className="mt-4 flex flex-wrap gap-2" aria-label="Tools used">
                                        {project.tools.map((tool) => (
                                            <li key={tool} className="tool-tag">{tool}</li>
                                        ))}
                                    </ul>
                                    <button
                                        type="button"
                                        onClick={() => openDetails(project)}
                                        className="mt-5 self-start font-semibold text-amber-700 underline-offset-4 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 dark:text-amber-400"
                                    >
                                        View details<span className="sr-only"> of {project.title}</span>
                                    </button>
                                </div>
                            </article>
                        ))}
                    </div>
                )}
            </div>

            {/* Native <dialog>: Esc to close and focus handling are built in */}
            <dialog
                ref={dialogRef}
                aria-labelledby="modal-title"
                onClick={(e) => e.target === dialogRef.current && closeDetails()}
                className="w-[calc(100%-2rem)] max-w-lg rounded-xl bg-white p-0 text-stone-700 backdrop:bg-stone-950/70 dark:bg-stone-900 dark:text-stone-300"
            >
                {selected && (
                    <>
                        {selected.image_url && (
                            <img src={selected.image_url} alt={`Preview image for ${selected.title}`} className="aspect-[16/10] w-full rounded-t-xl object-cover" />
                        )}
                        <div className="p-6">
                            <h3 id="modal-title" className="font-display text-2xl font-bold text-stone-900 dark:text-stone-50">{selected.title}</h3>
                            <p className="mt-1 font-mono text-xs text-stone-600 dark:text-stone-400">Completed {selected.date_completed}</p>
                            <p className="mt-3 leading-relaxed">{selected.description}</p>
                            <p className="mt-4 text-sm"><span className="font-semibold text-stone-900 dark:text-stone-50">Tools:</span> {selected.tools.join(', ')}</p>
                            <div className="mt-6 flex flex-wrap items-center gap-3">
                                {selected.project_url && (
                                    <a href={selected.project_url} target="_blank" rel="noopener noreferrer" className="rounded-md bg-amber-700 px-4 py-2 font-semibold text-white hover:bg-amber-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 dark:bg-amber-400 dark:text-stone-950 dark:hover:bg-amber-300">
                                        Open project
                                    </a>
                                )}
                                {selected.repository_url && (
                                    <a href={selected.repository_url} target="_blank" rel="noopener noreferrer" className="rounded-md border border-stone-400 px-4 py-2 font-semibold text-stone-800 hover:bg-stone-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 dark:border-stone-600 dark:text-stone-100 dark:hover:bg-stone-800">
                                        View code
                                    </a>
                                )}
                                <button type="button" onClick={closeDetails} className="rounded-md border border-stone-400 px-4 py-2 font-semibold text-stone-800 hover:bg-stone-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 dark:border-stone-600 dark:text-stone-100 dark:hover:bg-stone-800">
                                    Close
                                </button>
                            </div>
                        </div>
                    </>
                )}
            </dialog>
        </section>
    );
}
