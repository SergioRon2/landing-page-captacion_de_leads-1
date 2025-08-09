import { Testimonial } from "@/interface/ITestimonials";
import React from "react";

type TestimonialCardProps = {
    testimonial: Testimonial;
    onPress?: (testimonial: Testimonial) => void;
};

const TestimonialCard: React.FC<TestimonialCardProps> = ({ testimonial, onPress }) => {
    const handlePress = () => {
        if (onPress) {
            onPress(testimonial);
        }
    };

    return (
        <div
            onClick={handlePress}
            className="bg-white rounded-lg shadow p-6 flex flex-col items-center text-center cursor-pointer hover:opacity-80 transition-opacity duration-200"
        >
            {testimonial.avatarUrl && (
                <img
                    src={testimonial.avatarUrl}
                    alt={testimonial.name}
                    className="w-16 h-16 rounded-full mb-4"
                />
            )}
            <p className="text-gray-700 mb-4">"{testimonial.message}"</p>
            <div>
                <span className="font-semibold">{testimonial.name}</span>
                {testimonial.role && (
                    <span className="block text-sm text-gray-500">{testimonial.role}</span>
                )}
            </div>
        </div>
    );
};

export default TestimonialCard;