import React from 'react';
import Sidebar from './components/Sidebar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Resume from './components/Resume';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';
import './index.css';

function App() {
    return (
        <div className="font-poppins">
            <Sidebar />

            {/* Main Content - offset for desktop sidebar */}
            <main className="md:ml-[300px]">
                <Hero />
                <About />
                <Skills />
                <Resume />
                <Projects />
                <Contact />
                <Footer />
            </main>
            <BackToTop />
        </div>
    );
}

export default App;
