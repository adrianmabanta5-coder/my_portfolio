import { usePage } from '@inertiajs/react';

// Shows the one-time success message set by the controller (->with('success', '...')).
export default function FlashMessage() {
    const { flash } = usePage().props;

    if (!flash?.success) return null;

    return (
        <div role="status" className="mb-6 rounded-md border border-green-600 bg-green-50 p-4 text-sm font-medium text-green-900">
            {flash.success}
        </div>
    );
}
