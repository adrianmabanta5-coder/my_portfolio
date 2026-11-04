<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Casts\Attribute;
use Illuminate\Database\Eloquent\Model;

class Project extends Model
{
    public const CATEGORIES = ['web', 'design', 'data'];

    // Only these columns can be mass-assigned (protects against unexpected input).
    protected $fillable = [
        'title',
        'description',
        'tech_stack',
        'category',
        'project_url',
        'repository_url',
        'image',
        'date_completed',
    ];

    // Always include these computed values when the model is sent to React.
    protected $appends = ['image_url', 'tools'];

    protected function casts(): array
    {
        return ['date_completed' => 'date:Y-m-d'];
    }

    /** Full URL for the image. Seeded images live in public/images, uploads in storage. */
    protected function imageUrl(): Attribute
    {
        return Attribute::get(function () {
            if (! $this->image) {
                return null;
            }
            return str_starts_with($this->image, 'images/')
                ? asset($this->image)
                : asset('storage/' . $this->image);
        });
    }

    /** "HTML, Tailwind CSS" becomes ["HTML", "Tailwind CSS"] for the tool tags. */
    protected function tools(): Attribute
    {
        return Attribute::get(fn () => array_values(array_filter(array_map('trim', explode(',', $this->tech_stack ?? '')))));
    }
}
