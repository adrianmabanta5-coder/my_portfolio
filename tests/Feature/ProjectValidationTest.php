<?php

namespace Tests\Feature;

use App\Models\Project;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Tests\TestCase;

/** Automated version of the Part 4 validation test table. Run with: php artisan test */
class ProjectValidationTest extends TestCase
{
    use RefreshDatabase;

    private function validData(array $overrides = []): array
    {
        return array_merge([
            'title'          => 'My Test Project',
            'description'    => 'A description that is longer than twenty characters.',
            'tech_stack'     => 'HTML, Tailwind CSS',
            'category'       => 'web',
            'project_url'    => 'https://example.com',
            'repository_url' => 'https://github.com/example/repo',
            'date_completed' => '2026-10-01',
        ], $overrides);
    }

    protected function setUp(): void
    {
        parent::setUp();
        Storage::fake('public');
        $this->actingAs(User::factory()->create());
    }

    public function test_1_empty_form_shows_required_errors(): void
    {
        $this->post(route('projects.store'), [])
            ->assertSessionHasErrors(['title', 'description', 'tech_stack', 'category', 'date_completed']);
    }

    public function test_2_title_longer_than_100_characters_is_rejected(): void
    {
        $this->post(route('projects.store'), $this->validData(['title' => str_repeat('a', 101)]))
            ->assertSessionHasErrors('title');
    }

    public function test_3_invalid_url_and_invalid_date_are_rejected(): void
    {
        $this->post(route('projects.store'), $this->validData([
            'project_url'    => 'not a url',
            'date_completed' => 'abc',
        ]))->assertSessionHasErrors(['project_url', 'date_completed']);
    }

    public function test_4_duplicate_title_is_rejected_with_custom_message(): void
    {
        Project::create($this->validData());

        $this->post(route('projects.store'), $this->validData())
            ->assertSessionHasErrors(['title' => 'You already have a project with this title. Please choose a different one.']);
    }

    public function test_5_updating_without_changing_title_still_saves(): void
    {
        $project = Project::create($this->validData());

        $this->put(route('projects.update', $project), $this->validData(['description' => 'An updated description that is long enough.']))
            ->assertSessionHasNoErrors()
            ->assertRedirect(route('projects.index'));

        $this->assertDatabaseHas('projects', ['id' => $project->id, 'description' => 'An updated description that is long enough.']);
    }

    public function test_6_non_image_file_is_rejected(): void
    {
        $this->post(route('projects.store'), $this->validData([
            'image' => UploadedFile::fake()->create('notes.pdf', 100, 'application/pdf'),
        ]))->assertSessionHasErrors('image');
    }

    public function test_7_image_over_2mb_is_rejected(): void
    {
        $this->post(route('projects.store'), $this->validData([
            'image' => UploadedFile::fake()->image('big.jpg')->size(3000), // 3000 KB
        ]))->assertSessionHasErrors('image');
    }

    public function test_8_future_completion_date_is_rejected(): void
    {
        $this->post(route('projects.store'), $this->validData(['date_completed' => now()->addYear()->toDateString()]))
            ->assertSessionHasErrors('date_completed');
    }

    public function test_9_valid_data_is_saved_with_success_message(): void
    {
        $this->post(route('projects.store'), $this->validData())
            ->assertSessionHasNoErrors()
            ->assertRedirect(route('projects.index'))
            ->assertSessionHas('success');

        $this->assertDatabaseHas('projects', ['title' => 'My Test Project']);
    }

    public function test_10_delete_removes_the_record(): void
    {
        $project = Project::create($this->validData());

        $this->delete(route('projects.destroy', $project))->assertRedirect(route('projects.index'));

        $this->assertDatabaseMissing('projects', ['id' => $project->id]);
    }

    public function test_11_guests_cannot_manage_projects(): void
    {
        auth()->logout();

        $this->get(route('projects.index'))->assertRedirect(route('login'));
    }
}
