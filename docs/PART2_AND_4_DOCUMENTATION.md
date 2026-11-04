# Part 2: Chosen section and design

## Which section did I choose, and why?

I chose the **Projects** section. It is the part of my portfolio that changes the most: every new school activity or personal build means a new card, and old ones need fixing or removing. It is also the section visitors care about most, so it should be easy for me to keep current.

**Why a database instead of hard-coding?** With hard-coded HTML, every change means editing code, and one typo can break the page. With a database, I add, edit or delete a project through a form with validation, and the public page updates by itself. The same data can also be filtered, searched and sorted by date without rewriting markup.

## Fields

| Field | Data type | Why it is needed |
|---|---|---|
| title | string (max 100), unique | The project's name, shown on the card; unique so two projects are never confused. |
| description | text | Explains what the project is and does. |
| tech_stack | string (max 150) | Comma-separated tools; shown as tags on the card. |
| category | string (web / design / data) | Powers the public filter buttons. |
| project_url | string, nullable | Link to the live project, if there is one. |
| repository_url | string, nullable | Link to the source code, if there is one. |
| image | string (file path), nullable | Preview picture for the card. |
| date_completed | date | Used to sort newest first and shown in the details popup. |

(Plus `id`, `created_at`, `updated_at`.)

## Rules my data must follow

1. A title is required, 3 to 100 characters, and must be unique (when editing, a project may keep its own title).
2. A description is required and must be 20 to 1000 characters.
3. The tech stack is required and at most 150 characters.
4. The category must be one of: web, design, data.
5. Project URL and repository URL are optional, but if given must be valid URLs.
6. The completion date is required, must be a real date, and cannot be in the future.
7. An image is optional, but if given must be a JPG, PNG or WEBP file of at most 2 MB.

These rules are written in `app/Http/Requests/ProjectRequest.php`. Custom messages are defined for the unique title, description length, category, future date, image size and image type.

## Request flow (for the video)

**Route** (`routes/web.php`, `Route::resource`) → **Controller** (`ProjectController`) → **Validation** (`ProjectRequest`, runs before the controller body; failures send the user back with errors) → **Model** (`Project::create/update/delete`, using `$fillable`) → **Inertia** (`Inertia::render('Projects/Index', [...])` or a redirect with a `success` flash message) → **React page** (`Pages/Projects/*.jsx`, uses `useForm` to show errors beside each field and keep typed values).

The public page works the same way: `GET /` → `PortfolioController@home` → `Inertia::render('Home', ['projects' => ...])` → `Home.jsx` → `ProjectsSection.jsx`.

---

# Part 4: Validation test table

Automated versions of these cases are in `tests/Feature/ProjectValidationTest.php` (`php artisan test`).
**Fill in "Actual Result" and "Pass / Fail" yourself after testing in the browser.** If a test fails, write what you changed below the table.

| # | Test case | Input used | Expected result | Actual result | Pass / Fail |
|---|---|---|---|---|---|
| 1 | Empty form | All fields blank | Error under title, description, tech stack, category and date | | |
| 2 | Title too long | Title of 101 characters | Error under title (max 100) | | |
| 3 | Invalid URL | Project URL: `not a url` | Error under Project URL | | |
| 4 | Invalid date | Date: letters / a future date | Error under date | | |
| 5 | Duplicate title | Title of an existing project | Custom message: "You already have a project with this title..." | | |
| 6 | Update without changing title | Edit a project, change only the description | Saves successfully, success message shown | | |
| 7 | Not an image | Upload a PDF | Error under image | | |
| 8 | Image too large | Upload an image over 2 MB | Custom message: "The image is too big. The limit is 2 MB." | | |
| 9 | Values kept after an error | Fill the form, leave the title blank, submit | Error shown, other typed values still in the fields | | |
| 10 | Valid create | All fields correct | Saved, success message, appears on the public page | | |

**Fixes made after failed tests:** (write here, or "none")

---

# Part 5 video: quick checklist

1. **Intro:** name, portfolio, Projects section, why.
2. **Folder structure:** open each file from the table in `SETUP.md`.
3. **Flow:** Route → Controller → ProjectRequest → Project model → Inertia::render → React page.
4. **CRUD demo:** create, edit, delete (show the confirmation), then refresh the public page.
5. **Validation demo:** run test cases 1, 3, 5, 7 and 8 from the table above.
6. **Live change (don't cut the video):** add a new field, for example `client` (string, nullable, max 80). Steps: new migration (`php artisan make:migration add_client_to_projects_table --table=projects`), add `'client'` to `$fillable` in `Project.php`, add `'client' => ['nullable', 'string', 'max:80']` in `ProjectRequest.php`, add `client: ''` in `useForm` in Create.jsx and `client: project.client ?? ''` in Edit.jsx, add a `TextInput` with `InputError` in `ProjectForm.jsx`, then `php artisan migrate`. Show it saving, and show the error when you type 81 characters.
   Practice this once before recording.
