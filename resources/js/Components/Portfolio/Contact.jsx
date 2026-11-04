import { useState } from 'react';
import SectionTitle from './SectionTitle';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function getError(key, value) {
    const v = value.trim();
    if (key === 'name' && v.length < 2) return 'Please enter your name (at least 2 characters).';
    if (key === 'email') {
        if (v === '') return 'Please enter your email address.';
        if (!EMAIL_PATTERN.test(v)) return 'Please enter a valid email, like name@example.com.';
    }
    if (key === 'message' && v.length < 10) return 'Please write a message of at least 10 characters.';
    return '';
}

const EMPTY = { name: '', email: '', message: '' };

// Front-end-only contact form: nothing is sent anywhere.
export default function Contact() {
    const [values, setValues] = useState(EMPTY);
    const [errors, setErrors] = useState({});
    const [sent, setSent] = useState(false);

    function change(key, value) {
        setValues((v) => ({ ...v, [key]: value }));
        if (errors[key]) setErrors((e) => ({ ...e, [key]: getError(key, value) }));
    }

    function blur(key) {
        setErrors((e) => ({ ...e, [key]: getError(key, values[key]) }));
        setSent(false);
    }

    function submit(event) {
        event.preventDefault();
        const next = {};
        Object.keys(EMPTY).forEach((key) => {
            const error = getError(key, values[key]);
            if (error) next[key] = error;
        });
        setErrors(next);

        const firstInvalid = Object.keys(next)[0];
        if (firstInvalid) {
            setSent(false);
            document.getElementById(firstInvalid)?.focus();
            return;
        }
        setSent(true);
        setValues(EMPTY);
    }

    const field = (key, label, props = {}, Tag = 'input') => (
        <div>
            <label htmlFor={key} className="block text-sm font-semibold text-stone-900 dark:text-stone-50">{label}</label>
            <Tag
                id={key}
                name={key}
                value={values[key]}
                onChange={(e) => change(key, e.target.value)}
                onBlur={() => blur(key)}
                aria-invalid={errors[key] ? 'true' : 'false'}
                aria-describedby={`${key}-error`}
                className="form-field"
                {...props}
            />
            {errors[key] && <p id={`${key}-error`} className="form-error" role="alert">{errors[key]}</p>}
        </div>
    );

    return (
        <section id="contact" className="scroll-mt-16 border-t border-stone-200 bg-stone-100 dark:border-stone-800 dark:bg-stone-900">
            <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-5 lg:gap-14 lg:px-8">
                <div className="lg:col-span-2">
                    <SectionTitle title="Let's talk">
                        Looking for an intern, a teammate, or just want to say hi? Send a message or find me here.
                    </SectionTitle>
                    <ul className="mt-6 space-y-3">
                        <li><a className="contact-link" href="mailto:your.email@example.com">Email me</a></li>
                        <li><a className="contact-link" href="https://github.com/your-username" target="_blank" rel="noopener noreferrer">GitHub</a></li>
                        <li><a className="contact-link" href="https://www.linkedin.com/in/your-username" target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
                    </ul>
                </div>

                <form onSubmit={submit} noValidate className="space-y-5 rounded-xl border border-stone-200 bg-white p-5 dark:border-stone-800 dark:bg-stone-950 sm:p-8 lg:col-span-3">
                    {field('name', 'Name', { type: 'text', autoComplete: 'name' })}
                    {field('email', 'Email', { type: 'email', autoComplete: 'email' })}
                    {field('message', 'Message', { rows: 5 }, 'textarea')}
                    <button type="submit" className="w-full rounded-md bg-amber-700 px-6 py-3 font-semibold text-white hover:bg-amber-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 focus-visible:ring-offset-2 dark:bg-amber-400 dark:text-stone-950 dark:hover:bg-amber-300 dark:focus-visible:ring-offset-stone-950 sm:w-auto">
                        Send message
                    </button>
                    {sent && (
                        <p className="rounded-md border border-teal-700 bg-teal-50 p-4 font-medium text-teal-900 dark:border-teal-500 dark:bg-teal-950 dark:text-teal-100" role="status">
                            Thanks! Your message was checked and looks good. (This demo form does not actually send it.)
                        </p>
                    )}
                </form>
            </div>
        </section>
    );
}
