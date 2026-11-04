import { Link } from '@inertiajs/react';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';

const areaClass =
    'mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500';

/**
 * Shared form used by BOTH Create and Edit.
 * The page owns the Inertia form state (useForm); this component only draws the fields.
 * Because the state lives in useForm, typed values are NOT lost when validation fails.
 */
export default function ProjectForm({ form, categories, onSubmit, submitLabel, currentImageUrl }) {
    const { data, setData, errors, processing } = form;

    return (
        <form onSubmit={onSubmit} className="space-y-6" noValidate>
            <div>
                <InputLabel htmlFor="title" value="Title" />
                <TextInput
                    id="title"
                    className="mt-1 block w-full"
                    value={data.title}
                    onChange={(e) => setData('title', e.target.value)}
                    aria-invalid={errors.title ? 'true' : 'false'}
                    maxLength={100}
                />
                <InputError message={errors.title} className="mt-2" />
            </div>

            <div>
                <InputLabel htmlFor="description" value="Description" />
                <textarea
                    id="description"
                    rows={4}
                    className={areaClass}
                    value={data.description}
                    onChange={(e) => setData('description', e.target.value)}
                    aria-invalid={errors.description ? 'true' : 'false'}
                />
                <InputError message={errors.description} className="mt-2" />
            </div>

            <div>
                <InputLabel htmlFor="tech_stack" value="Tech stack (comma-separated)" />
                <TextInput
                    id="tech_stack"
                    className="mt-1 block w-full"
                    placeholder="HTML, Tailwind CSS, JavaScript"
                    value={data.tech_stack}
                    onChange={(e) => setData('tech_stack', e.target.value)}
                    aria-invalid={errors.tech_stack ? 'true' : 'false'}
                />
                <InputError message={errors.tech_stack} className="mt-2" />
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
                <div>
                    <InputLabel htmlFor="category" value="Category" />
                    <select
                        id="category"
                        className={areaClass}
                        value={data.category}
                        onChange={(e) => setData('category', e.target.value)}
                        aria-invalid={errors.category ? 'true' : 'false'}
                    >
                        <option value="">Choose a category</option>
                        {categories.map((c) => (
                            <option key={c} value={c}>{c}</option>
                        ))}
                    </select>
                    <InputError message={errors.category} className="mt-2" />
                </div>

                <div>
                    <InputLabel htmlFor="date_completed" value="Date completed" />
                    <TextInput
                        id="date_completed"
                        type="date"
                        className="mt-1 block w-full"
                        value={data.date_completed}
                        onChange={(e) => setData('date_completed', e.target.value)}
                        aria-invalid={errors.date_completed ? 'true' : 'false'}
                    />
                    <InputError message={errors.date_completed} className="mt-2" />
                </div>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
                <div>
                    <InputLabel htmlFor="project_url" value="Project URL (optional)" />
                    <TextInput
                        id="project_url"
                        className="mt-1 block w-full"
                        placeholder="https://"
                        value={data.project_url}
                        onChange={(e) => setData('project_url', e.target.value)}
                        aria-invalid={errors.project_url ? 'true' : 'false'}
                    />
                    <InputError message={errors.project_url} className="mt-2" />
                </div>

                <div>
                    <InputLabel htmlFor="repository_url" value="Repository URL (optional)" />
                    <TextInput
                        id="repository_url"
                        className="mt-1 block w-full"
                        placeholder="https://github.com/..."
                        value={data.repository_url}
                        onChange={(e) => setData('repository_url', e.target.value)}
                        aria-invalid={errors.repository_url ? 'true' : 'false'}
                    />
                    <InputError message={errors.repository_url} className="mt-2" />
                </div>
            </div>

            <div>
                <InputLabel htmlFor="image" value="Image (JPG, PNG or WEBP, max 2 MB)" />
                {currentImageUrl && (
                    <img src={currentImageUrl} alt="Current project image" className="mt-2 h-24 rounded-md border border-gray-300 object-cover" />
                )}
                <input
                    id="image"
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    className="mt-2 block w-full text-sm text-gray-700"
                    onChange={(e) => setData('image', e.target.files[0] ?? null)}
                    aria-invalid={errors.image ? 'true' : 'false'}
                />
                {currentImageUrl && <p className="mt-1 text-xs text-gray-600">Leave empty to keep the current image.</p>}
                <InputError message={errors.image} className="mt-2" />
            </div>

            <div className="flex items-center gap-4">
                <PrimaryButton disabled={processing}>{processing ? 'Saving…' : submitLabel}</PrimaryButton>
                <Link href={route('projects.index')} className="text-sm text-gray-700 underline hover:text-gray-900">
                    Cancel
                </Link>
            </div>
        </form>
    );
}
