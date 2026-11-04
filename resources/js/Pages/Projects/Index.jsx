import { useState } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import FlashMessage from '@/Components/FlashMessage';
import Modal from '@/Components/Modal';
import DangerButton from '@/Components/DangerButton';
import SecondaryButton from '@/Components/SecondaryButton';
import TextInput from '@/Components/TextInput';

// Laravel sends labels like "&laquo; Previous"; turn the HTML entities into plain symbols.
const pageLabel = (label) => label.replace('&laquo;', '«').replace('&raquo;', '»');

export default function Index({ projects, filters }) {
    const [search, setSearch] = useState(filters.search ?? '');
    const [toDelete, setToDelete] = useState(null); // the project waiting for delete confirmation

    function runSearch(e) {
        e.preventDefault();
        router.get(route('projects.index'), { search }, { preserveState: true, replace: true });
    }

    function confirmDelete() {
        router.delete(route('projects.destroy', toDelete.id), {
            preserveScroll: true,
            onFinish: () => setToDelete(null),
        });
    }

    return (
        <AuthenticatedLayout
            header={
                <div className="flex items-center justify-between">
                    <h2 className="text-xl font-semibold leading-tight text-gray-800">Projects</h2>
                    <Link href={route('projects.create')} className="rounded-md bg-gray-800 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-white hover:bg-gray-700">
                        New project
                    </Link>
                </div>
            }
        >
            <Head title="Manage projects" />

            <div className="py-12">
                <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
                    <FlashMessage />

                    <form onSubmit={runSearch} className="mb-4 flex gap-2" role="search">
                        <label htmlFor="search" className="sr-only">Search projects by title</label>
                        <TextInput id="search" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by title" className="w-full max-w-xs" />
                        <SecondaryButton type="submit">Search</SecondaryButton>
                    </form>

                    <div className="overflow-x-auto bg-white shadow sm:rounded-lg">
                        <table className="min-w-full divide-y divide-gray-200 text-left text-sm">
                            <thead className="bg-gray-50 text-gray-700">
                                <tr>
                                    <th scope="col" className="px-4 py-3">Image</th>
                                    <th scope="col" className="px-4 py-3">Title</th>
                                    <th scope="col" className="px-4 py-3">Category</th>
                                    <th scope="col" className="px-4 py-3">Completed</th>
                                    <th scope="col" className="px-4 py-3">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200">
                                {projects.data.length === 0 && (
                                    <tr><td colSpan="5" className="px-4 py-8 text-center text-gray-600">No projects found.</td></tr>
                                )}
                                {projects.data.map((project) => (
                                    <tr key={project.id}>
                                        <td className="px-4 py-3">
                                            {project.image_url ? (
                                                <img src={project.image_url} alt={`Preview of ${project.title}`} className="h-12 w-20 rounded object-cover" />
                                            ) : (
                                                <span className="text-gray-600">None</span>
                                            )}
                                        </td>
                                        <td className="px-4 py-3 font-medium text-gray-900">{project.title}</td>
                                        <td className="px-4 py-3 capitalize">{project.category}</td>
                                        <td className="px-4 py-3">{project.date_completed}</td>
                                        <td className="px-4 py-3">
                                            <div className="flex gap-4">
                                                <Link href={route('projects.edit', project.id)} className="font-medium text-indigo-700 hover:underline">
                                                    Edit<span className="sr-only"> {project.title}</span>
                                                </Link>
                                                <button type="button" onClick={() => setToDelete(project)} className="font-medium text-red-700 hover:underline">
                                                    Delete<span className="sr-only"> {project.title}</span>
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {/* Pagination (bonus) */}
                    {projects.links.length > 3 && (
                        <nav className="mt-4 flex flex-wrap gap-1" aria-label="Pagination">
                            {projects.links.map((link, i) =>
                                link.url ? (
                                    <Link
                                        key={i}
                                        href={link.url}
                                        className={`rounded border px-3 py-1 text-sm ${link.active ? 'border-gray-800 bg-gray-800 text-white' : 'border-gray-300 bg-white text-gray-700 hover:bg-gray-100'}`}
                                    >
                                        {pageLabel(link.label)}
                                    </Link>
                                ) : (
                                    <span key={i} className="rounded border border-gray-200 px-3 py-1 text-sm text-gray-500">{pageLabel(link.label)}</span>
                                )
                            )}
                        </nav>
                    )}
                </div>
            </div>

            {/* Delete confirmation */}
            <Modal show={toDelete !== null} onClose={() => setToDelete(null)} maxWidth="md">
                <div className="p-6">
                    <h2 className="text-lg font-semibold text-gray-900">Delete this project?</h2>
                    <p className="mt-2 text-sm text-gray-700">
                        "{toDelete?.title}" will be removed from the database and from your public portfolio. This cannot be undone.
                    </p>
                    <div className="mt-6 flex justify-end gap-3">
                        <SecondaryButton onClick={() => setToDelete(null)}>Cancel</SecondaryButton>
                        <DangerButton onClick={confirmDelete}>Delete project</DangerButton>
                    </div>
                </div>
            </Modal>
        </AuthenticatedLayout>
    );
}
