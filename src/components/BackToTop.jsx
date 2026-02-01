import React, { useState, useEffect } from 'react';
import { ChevronUp } from 'lucide-react';

const BackToTop = () => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const toggleVisibility = () => {
            if (window.pageYOffset > 300) {
                setIsVisible(true);
            } else {
                setIsVisible(false);
            }
        };

        window.addEventListener('scroll', toggleVisibility);

        return () => {
            window.removeEventListener('scroll', toggleVisibility);
        };
    }, []);

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth',
        });
    };

    return (
        <button
            onClick={scrollToTop}
            className={`fixed bottom-8 right-8 md:bottom-8 md:right-8 w-10 h-10 md:w-12 md:h-12 bg-accent rounded-full flex items-center justify-center shadow-lg hover:bg-[#0f9b4f] hover:scale-110 transition-all duration-300 z-50 ${isVisible
                    ? 'opacity-100 scale-100'
                    : 'opacity-0 scale-75 pointer-events-none'
                }`}
            aria-label="Back to top"
        >
            <ChevronUp className="text-darker" size={24} />
        </button>
    );
};

export default BackToTop;
