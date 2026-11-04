<?php

namespace App\Http\Controllers;

use App\Http\Requests\ProjectRequest;
use App\Models\Project;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;

/**
 * Admin-side CRUD for the Projects section.
 * Every route that uses this controller sits behind the "auth" middleware.
 */
class ProjectController extends Controller
{
    /** READ (list): searchable, paginated table of all projects. */
    public function index(Request $request): Response
    {
        $search = trim((string) $request->input('search', ''));

        $projects = Project::query()
            ->when($search !== '', fn ($q) => $q->where('title', 'like', "%{$search}%"))
            ->orderByDesc('date_completed')
            ->paginate(8)
            ->withQueryString();

        return Inertia::render('Projects/Index', [
            'projects' => $projects,
            'filters'  => ['search' => $search],
        ]);
    }

    /** Show the empty form. */
    public function create(): Response
    {
        return Inertia::render('Projects/Create', ['categories' => Project::CATEGORIES]);
    }

    /** CREATE: validation already ran inside ProjectRequest. */
    public function store(ProjectRequest $request): RedirectResponse
    {
        $data = $request->validated();

        if ($request->hasFile('image')) {
            $data['image'] = $request->file('image')->store('projects', 'public');
        }

        Project::create($data);

        return redirect()->route('projects.index')->with('success', 'Project created successfully.');
    }

    /** Show the form filled with the existing values. */
    public function edit(Project $project): Response
    {
        return Inertia::render('Projects/Edit', [
            'project'    => $project,
            'categories' => Project::CATEGORIES,
        ]);
    }

    /** UPDATE */
    public function update(ProjectRequest $request, Project $project): RedirectResponse
    {
        $data = $request->validated();

        if ($request->hasFile('image')) {
            $this->deleteStoredImage($project);
            $data['image'] = $request->file('image')->store('projects', 'public');
        } else {
            unset($data['image']); // keep the current image when no new file was chosen
        }

        $project->update($data);

        return redirect()->route('projects.index')->with('success', 'Project updated successfully.');
    }

    /** DELETE */
    public function destroy(Project $project): RedirectResponse
    {
        $this->deleteStoredImage($project);
        $project->delete();

        return redirect()->route('projects.index')->with('success', 'Project deleted.');
    }

    /** Remove an uploaded file from disk. Seeded images in public/images are left alone. */
    private function deleteStoredImage(Project $project): void
    {
        if ($project->image && ! str_starts_with($project->image, 'images/')) {
            Storage::disk('public')->delete($project->image);
        }
    }
}
