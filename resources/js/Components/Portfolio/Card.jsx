// Reusable bordered card (used by Skills, and any other boxed content).
export default function Card({ as: Tag = 'article', className = '', children }) {
    return (
        <Tag className={`rounded-xl border border-stone-200 bg-white dark:border-stone-800 dark:bg-stone-900 ${className}`}>
            {children}
        </Tag>
    );
}
