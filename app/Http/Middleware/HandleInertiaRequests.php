<?php

namespace App\Http\Middleware;

use Illuminate\Http\Request;
use Inertia\Middleware;

class HandleInertiaRequests extends Middleware
{
    protected $rootView = 'app';

    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    /** Data available to every React page through usePage().props */
    public function share(Request $request): array
    {
        return [
            ...parent::share($request),
            'auth' => [
                'user' => $request->user(),
            ],
            // One-time success message set with ->with('success', '...') in the controller
            'flash' => [
                'success' => fn () => $request->session()->get('success'),
            ],
        ];
    }
}
