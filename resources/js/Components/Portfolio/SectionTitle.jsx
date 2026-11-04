// Reusable heading (+ optional intro line) used by every section.
export default function SectionTitle({ title, children }) {
    return (
        <>
            <h2 className="font-display text-3xl font-bold text-stone-900 dark:text-stone-50 sm:text-4xl">{title}</h2>
            {children && <p className="mt-3 max-w-2xl text-stone-600 dark:text-stone-400">{children}</p>}
        </>
    );
}
