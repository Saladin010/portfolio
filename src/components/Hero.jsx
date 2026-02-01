import React, { useState, useEffect } from 'react';
import { ChevronDown } from 'lucide-react';

const Hero = () => {
    const [text, setText] = useState('');
    const [wordIndex, setWordIndex] = useState(0);
    const [isDeleting, setIsDeleting] = useState(false);
    const [isPaused, setIsPaused] = useState(false);

    const words = [
        'Backend .NET Developer',
        'Team Leader',
        'API Specialist',
        'Problem Solver',
    ];

    useEffect(() => {
        const currentWord = words[wordIndex];
        const typingSpeed = isDeleting ? 100 : 150;

        if (isPaused) {
            const pauseTimer = setTimeout(() => {
                setIsPaused(false);
                setIsDeleting(true);
            }, 2000);
            return () => clearTimeout(pauseTimer);
        }

        if (!isDeleting && text === currentWord) {
            setIsPaused(true);
            return;
        }

        if (isDeleting && text === '') {
            setIsDeleting(false);
            setWordIndex((prev) => (prev + 1) % words.length);
            return;
        }

        const timer = setTimeout(() => {
            setText((prev) => {
                if (isDeleting) {
                    return currentWord.substring(0, prev.length - 1);
                } else {
                    return currentWord.substring(0, prev.length + 1);
                }
            });
        }, typingSpeed);

        return () => clearTimeout(timer);
    }, [text, wordIndex, isDeleting, isPaused]);

    return (
        <section
            id="home"
            className="min-h-screen flex items-center justify-center bg-darker relative"
        >
            {/* Background overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-darker via-dark to-darker opacity-50"></div>

            {/* Content */}
            <div className="relative z-10 text-center px-6">
                <h1 className="text-4xl md:text-6xl font-bold text-textPrimary mb-4 fade-in-up">
                    Salah Eldin
                </h1>
                <div className="text-xl md:text-3xl text-textSecondary fade-in-up-delay">
                    <span>I'm a </span>
                    <span className="text-accent font-semibold">
                        {text}
                        <span className="animate-cursor-blink">|</span>
                    </span>
                </div>
            </div>

            {/* Scroll Indicator */}
            <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
                <ChevronDown size={32} className="text-accent" />
            </div>
        </section>
    );
};

export default Hero;
