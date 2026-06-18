"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Quote } from "lucide-react";
import MagicBento from "./MagicBento";

const testimonials = [
    {
        quote: "The cleanest energy I've ever felt. No jitters, just focus.",
        author: "Alex H., Tech Lead",
        rating: 5,
    },
    {
        quote: "Tasting notes are incredibly precise. Stone fruit is undeniable.",
        author: "Sarah J., Sommelier",
        rating: 5,
    },
    {
        quote: "Finally, luxury coffee that respects the planet.",
        author: "Marcus T., Architect",
        rating: 5,
    },
    {
        quote: "My morning ritual has never been this elevated.",
        author: "Elena R., Designer",
        rating: 5,
    },
];

export default function Testimonials() {
    const containerRef = useRef<HTMLDivElement>(null);

    const bentoCards = testimonials.map((t) => ({
        color: '#0B0907',
        label: "★".repeat(t.rating),
        title: `"${t.quote}"`,
        description: t.author,
        icon: <Quote size={18} className="text-brand-gold" />
    }));

    return (
        <section ref={containerRef} className="py-32 bg-brand-dark overflow-hidden relative">
            <div className="mb-16 text-center">
                <h2 className="text-3xl md:text-5xl font-heading text-brand-cream tracking-tighter px-4">
                    THE <span className="text-brand-gold">RITUAL</span> SHARED
                </h2>
            </div>

            <div className="container mx-auto px-6 max-w-6xl">
                <MagicBento
                    cards={bentoCards}
                    textAutoHide={false}
                    enableStars
                    enableSpotlight
                    enableBorderGlow={true}
                    enableTilt={false}
                    enableMagnetism={false}
                    clickEffect
                    spotlightRadius={300}
                    particleCount={10}
                    glowColor="212, 175, 55"
                    disableAnimations={false}
                />
            </div>
        </section>
    );
}
