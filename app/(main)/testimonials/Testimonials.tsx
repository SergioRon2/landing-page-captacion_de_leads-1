'use client';
import TestimonialCard from "@/components/testimonial-card/TestimonialCard";
import { testimonials } from "@/data/testimonials";
import { Testimonial } from "@/interface/ITestimonials";
import React from "react";

const Testimonials: React.FC = () => {
    const [selected, setSelected] = React.useState<Testimonial | null>(null);
    const [modal, setModal] = React.useState(false);

    const handlePress = (testimonial: Testimonial) => {
        setSelected(testimonial);
        setModal(true);
    }

    return <>
        <section className="w-full mx-auto px-6 py-2">
            <div className="grid gap-6 md:grid-cols-4">
                {testimonials.map((t, idx) => (
                    <TestimonialCard
                        key={idx}
                        testimonial={t}
                        onPress={handlePress}
                    />
                ))}
            </div>
        </section>

        {modal && selected && (
            <div 
                onClick={() => {
                setModal(false);
                setSelected(null);
                }} 
                className="fixed transition-all duration-300 inset-0 bg-black/60 flex items-center justify-center z-50"
            >
                <div className="bg-white rounded-lg p-6 max-w-md w-full">
                    {selected.avatarUrl && (
                        <img
                            src={selected.avatarUrl}
                            alt={selected.name}
                            className="w-16 h-16 rounded-full mb-4 mx-auto"
                        />
                    )}
                    <p className="text-gray-700 mb-4">"{selected.message}"</p>
                    <div>
                        <span className="font-semibold">{selected.name}</span>
                        <span className="block text-sm text-gray-500">{selected.role}</span>
                    </div>
                </div>
            </div>
        )}
    </>
};

export default Testimonials;