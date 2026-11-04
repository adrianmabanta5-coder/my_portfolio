import { Head, useForm } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import ProjectForm from '@/Components/ProjectForm';

export default function Create({ categories }) {
    const form = useForm({
        title: '',
        description: '',
        tech_stack: '',
        category: '',
        project_url: '',
        repository_url: '',
        date_completed: '',
        image: null,
    });

    function submit(e) {
        e.preventDefault();
        // forceFormData is needed because the form contains a file
        form.post(route('projects.store'), { forceFormData: true });
    }

    return (
        <AuthenticatedLayout header={<h2 className="text-xl font-semibold leading-tight text-gray-800">New project</h2>}>
            <Head title="New project" />
            <div className="py-12">
                <div className="mx-auto max-w-3xl sm:px-6 lg:px-8">
                    <div className="bg-white p-6 shadow sm:rounded-lg">
                        <ProjectForm form={form} categories={categories} onSubmit={submit} submitLabel="Create project" />
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
