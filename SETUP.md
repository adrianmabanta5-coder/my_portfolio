# Setup: Laravel + Inertia + React portfolio

This folder is an **overlay**: only the files you add or change on top of a fresh Laravel + Breeze (React) install.
Requirements: PHP 8.2+, Composer, Node 18+.

## 1. Create the base project

```bash
composer create-project laravel/laravel portfolio-laravel
cd portfolio-laravel
composer require laravel/breeze --dev
php artisan breeze:install react
```

When Breeze asks: dark mode = **No** (the portfolio has its own), testing = **PHPUnit**, SSR = **No**.
Breeze gives you Inertia + React + Tailwind + login pages + the shared form components (`InputLabel`, `TextInput`, `InputError`, `PrimaryButton`, `Modal`...).

## 2. Copy this overlay on top

Copy everything from this folder into the project root, **except** `SETUP.md` and `docs/`
(or keep `docs/` for your submission). Allow it to overwrite these existing files:

- `routes/web.php`
- `tailwind.config.js`
- `resources/css/app.css`
- `resources/views/app.blade.php`
- `app/Http/Middleware/HandleInertiaRequests.php`
- `database/seeders/DatabaseSeeder.php`

Optional cleanup: delete `resources/js/Pages/Welcome.jsx` (no longer used).

## 3. Set the admin password, then run

Add to `.env`: `ADMIN_PASSWORD=choose-a-strong-password`
Then change the email in `database/seeders/DatabaseSeeder.php` to your own.

```bash
php artisan storage:link        # makes uploaded images reachable
php artisan migrate --seed      # creates the projects table + admin user + 4 sample projects
npm install
npm run dev                     # leave running
php artisan serve               # in a second terminal
```

- Public portfolio: http://localhost:8000
- Admin login: http://localhost:8000/login, then you land on the projects list.

## 4. Lock registration (important)

Breeze lets anyone register, and every logged-in user can manage projects.
Open `routes/auth.php` and delete (or comment out) the two `register` routes
(`Route::get('register', ...)` and `Route::post('register', ...)`) inside the `guest` group.

## 5. Run the validation tests

```bash
php artisan test --filter=ProjectValidationTest
```

## Where things live (for the video)

| Piece | File |
|---|---|
| Migration | `database/migrations/2026_11_01_000000_create_projects_table.php` |
| Model | `app/Models/Project.php` |
| Controller (admin CRUD) | `app/Http/Controllers/ProjectController.php` |
| Public page controller | `app/Http/Controllers/PortfolioController.php` |
| Validation | `app/Http/Requests/ProjectRequest.php` |
| Routes | `routes/web.php` (`Route::resource('projects', ...)`) |
| Pages | `resources/js/Pages/Projects/{Index,Create,Edit}.jsx`, `resources/js/Pages/Home.jsx` |
| Components | `resources/js/Components/ProjectForm.jsx`, `FlashMessage.jsx`, `Components/Portfolio/*` |
| Tests | `tests/Feature/ProjectValidationTest.php` |
