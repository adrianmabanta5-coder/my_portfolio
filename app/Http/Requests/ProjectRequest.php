<?php

namespace App\Http\Requests;

use App\Models\Project;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class ProjectRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true; // access is already limited by the "auth" middleware in routes/web.php
    }

    public function rules(): array
    {
        // On update, $this->route('project') is the record being edited.
        // ignore() lets it keep its own title without triggering "already taken".
        $project = $this->route('project');

        return [
            'title' => [
                'required', 'string', 'min:3', 'max:100',
                Rule::unique('projects', 'title')->ignore($project),
            ],
            'description'    => ['required', 'string', 'min:20', 'max:1000'],
            'tech_stack'     => ['required', 'string', 'max:150'],
            'category'       => ['required', Rule::in(Project::CATEGORIES)],
            'project_url'    => ['nullable', 'url', 'max:255'],
            'repository_url' => ['nullable', 'url', 'max:255'],
            'date_completed' => ['required', 'date', 'before_or_equal:today'],
            'image'          => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:2048'], // 2048 KB = 2 MB
        ];
    }

    public function messages(): array
    {
        return [
            'title.unique'                 => 'You already have a project with this title. Please choose a different one.',
            'description.min'              => 'Please describe the project in at least 20 characters.',
            'category.in'                  => 'Pick one of the listed categories: web, design or data.',
            'date_completed.before_or_equal' => 'The completion date cannot be in the future.',
            'image.max'                    => 'The image is too big. The limit is 2 MB.',
            'image.mimes'                  => 'The image must be a JPG, PNG or WEBP file.',
        ];
    }
}
