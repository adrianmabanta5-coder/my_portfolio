<?php

namespace App\Http\Controllers;

use App\Models\Project;
use Inertia\Inertia;
use Inertia\Response;

/** The public portfolio page that visitors see. */
class PortfolioController extends Controller
{
    public function home(): Response
    {
        return Inertia::render('Home', [
            // Newest first. The model's $appends adds image_url and tools.
            'projects' => Project::orderByDesc('date_completed')->get(),
        ]);
    }
}
