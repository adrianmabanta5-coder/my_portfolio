import { Head, useForm } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import ProjectForm from '@/Components/ProjectForm';

export default function Edit({ project, categories }) {
    const form = useForm({
        _method: 'put', // PHP can't read files from a real PUT request, so we POST and spoof PUT
        title: project.title,
        description: project.description,
        tech_stack: project.tech_stack,
        category: project.category,
        project_url: project.project_url ?? '',
        repository_url: project.repository_url ?? '',
        date_completed: project.date_completed,
        image: null,
    });

    function submit(e) {
        e.preventDefault();
        form.post(route('projects.update', project.id), { forceFormData: true });
    }

    return (
        <AuthenticatedLayout header={<h2 className="text-xl font-semibold leading-tight text-gray-800">Edit project</h2>}>
            <Head title={`Edit ${project.title}`} />
            <div className="py-12">
                <div className="mx-auto max-w-3xl sm:px-6 lg:px-8">
                    <div className="bg-white p-6 shadow sm:rounded-lg">
                        <ProjectForm
                            form={form}
                            categories={categories}
                            onSubmit={submit}
                            submitLabel="Save changes"
                            currentImageUrl={project.image_url}
                        />
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
