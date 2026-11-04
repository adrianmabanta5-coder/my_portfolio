<?php

use App\Http\Controllers\PortfolioController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\ProjectController;
use Illuminate\Support\Facades\Route;

// Public portfolio page (shows the projects stored in the database)
Route::get('/', [PortfolioController::class, 'home'])->name('home');

// Admin area: only logged-in users can manage projects
Route::middleware('auth')->group(function () {
    // Breeze redirects here after login, so send the admin straight to the projects list
    Route::get('/dashboard', fn () => redirect()->route('projects.index'))->name('dashboard');

    // index, create, store, edit, update, destroy (no public "show" page needed)
    Route::resource('projects', ProjectController::class)->except('show');

    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

require __DIR__ . '/auth.php';
