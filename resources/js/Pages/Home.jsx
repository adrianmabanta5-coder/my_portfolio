import { Head } from '@inertiajs/react';
import Navbar from '@/Components/Portfolio/Navbar';
import Footer from '@/Components/Portfolio/Footer';
import Hero from '@/Components/Portfolio/Hero';
import About from '@/Components/Portfolio/About';
import Skills from '@/Components/Portfolio/Skills';
import ProjectsSection from '@/Components/Portfolio/ProjectsSection';
import Journey from '@/Components/Portfolio/Journey';
import Contact from '@/Components/Portfolio/Contact';

// Public portfolio page. "projects" comes from PortfolioController@home.
export default function Home({ projects }) {
    return (
        <>
            <Head title="Adrian Mabanta | Aspiring IT Professional" />

            <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-amber-700 focus:px-4 focus:py-2 focus:text-white">
                Skip to content
            </a>

            <Navbar />
            <main id="main">
                <Hero />
                <About />
                <Skills />
                <ProjectsSection projects={projects} />
                <Journey />
                <Contact />
            </main>
            <Footer />
        </>
    );
}
