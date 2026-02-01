import React, { useState, useRef, useEffect } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: '',
    });
    const [isVisible, setIsVisible] = useState(false);
    const sectionRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                }
            },
            { threshold: 0.2 }
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => {
            if (sectionRef.current) {
                observer.unobserve(sectionRef.current);
            }
        };
    }, []);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Handle form submission logic here
        console.log('Form submitted:', formData);
    };

    const contactInfo = [
        {
            icon: Mail,
            label: 'Email',
            value: 'salaheldin.dev@gmail.com',
            link: 'mailto:salaheldin.dev@gmail.com',
        },
        {
            icon: Phone,
            label: 'Phone',
            value: '+201104136883',
            link: 'tel:+201104136883',
        },
        {
            icon: MapPin,
            label: 'Location',
            value: 'Zagazig, Sharqia, Egypt',
            link: null,
        },
    ];

    return (
        <section
            id="contact"
            ref={sectionRef}
            className="py-20 px-4 bg-darker"
        >
            <div className="max-w-6xl mx-auto">
                {/* Section Title */}
                <div className="mb-12">
                    <h2 className="text-3xl font-bold text-textPrimary inline-block">
                        Contact
                    </h2>
                    <div className="w-[50px] h-1 bg-accent mt-2"></div>
                </div>

                <div className="grid md:grid-cols-5 gap-8">
                    {/* Left Column - Contact Info */}
                    <div
                        className={`md:col-span-2 transition-all duration-1000 ${isVisible
                                ? 'opacity-100 translate-x-0'
                                : 'opacity-0 -translate-x-10'
                            }`}
                    >
                        <h3 className="text-2xl font-semibold text-textPrimary mb-6">
                            Get In Touch
                        </h3>
                        <p className="text-textSecondary leading-relaxed mb-8">
                            I'm currently open to new opportunities and collaborations.
                            Whether you have a question or just want to say hi, feel free to reach out!
                        </p>

                        {/* Contact Info Items */}
                        <div className="space-y-6">
                            {contactInfo.map((item, index) => (
                                <div
                                    key={index}
                                    className={`flex items-start gap-4 transition-all duration-500 ${isVisible
                                            ? 'opacity-100 translate-y-0'
                                            : 'opacity-0 translate-y-5'
                                        }`}
                                    style={{ transitionDelay: `${200 + index * 100}ms` }}
                                >
                                    <div className="w-12 h-12 bg-dark rounded-lg flex items-center justify-center flex-shrink-0">
                                        <item.icon className="text-accent" size={20} />
                                    </div>
                                    <div>
                                        <h4 className="text-textPrimary font-semibold mb-1">
                                            {item.label}
                                        </h4>
                                        {item.link ? (
                                            <a
                                                href={item.link}
                                                className="text-textSecondary hover:text-accent transition-colors duration-300"
                                            >
                                                {item.value}
                                            </a>
                                        ) : (
                                            <p className="text-textSecondary">{item.value}</p>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right Column - Contact Form */}
                    <div
                        className={`md:col-span-3 transition-all duration-1000 delay-300 ${isVisible
                                ? 'opacity-100 translate-x-0'
                                : 'opacity-0 translate-x-10'
                            }`}
                    >
                        <form onSubmit={handleSubmit} className="space-y-6">
                            {/* Name and Email Row */}
                            <div className="grid md:grid-cols-2 gap-6">
                                <div>
                                    <label
                                        htmlFor="name"
                                        className="block text-textPrimary font-medium mb-2"
                                    >
                                        Your Name
                                    </label>
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                        className="w-full px-4 py-3 bg-dark border border-border rounded-lg text-textPrimary focus:outline-none focus:border-accent transition-colors duration-300"
                                        placeholder="John Doe"
                                    />
                                </div>
                                <div>
                                    <label
                                        htmlFor="email"
                                        className="block text-textPrimary font-medium mb-2"
                                    >
                                        Your Email
                                    </label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                        className="w-full px-4 py-3 bg-dark border border-border rounded-lg text-textPrimary focus:outline-none focus:border-accent transition-colors duration-300"
                                        placeholder="john@example.com"
                                    />
                                </div>
                            </div>

                            {/* Subject */}
                            <div>
                                <label
                                    htmlFor="subject"
                                    className="block text-textPrimary font-medium mb-2"
                                >
                                    Subject
                                </label>
                                <input
                                    type="text"
                                    id="subject"
                                    name="subject"
                                    value={formData.subject}
                                    onChange={handleChange}
                                    required
                                    className="w-full px-4 py-3 bg-dark border border-border rounded-lg text-textPrimary focus:outline-none focus:border-accent transition-colors duration-300"
                                    placeholder="Project Inquiry"
                                />
                            </div>

                            {/* Message */}
                            <div>
                                <label
                                    htmlFor="message"
                                    className="block text-textPrimary font-medium mb-2"
                                >
                                    Message
                                </label>
                                <textarea
                                    id="message"
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    required
                                    rows="6"
                                    className="w-full px-4 py-3 bg-dark border border-border rounded-lg text-textPrimary focus:outline-none focus:border-accent transition-colors duration-300 resize-none"
                                    placeholder="Your message here..."
                                ></textarea>
                            </div>

                            {/* Submit Button */}
                            <button
                                type="submit"
                                className="w-full bg-accent text-darker px-8 py-4 rounded-lg font-semibold flex items-center justify-center gap-2 hover:bg-opacity-90 transition-all duration-300 hover:shadow-lg hover:shadow-accent/30"
                            >
                                <Send size={20} />
                                Send Message
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
