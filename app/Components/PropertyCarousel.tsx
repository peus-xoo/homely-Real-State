"use client";

import {Fragment, useEffect, useRef, useState} from "react";
import {gsap} from "gsap";
import HeroSlide from "./HeroSlide";
import {money} from "@/lib/format";

const HIDDEN = "polygon(0% 100%, 0% 100%, 0% 100%, 0% 100%)";
const VISIBLE = "polygon(0% -100%, 200% 100%, 100% 100%, 0% 100%)";

// Same animation as before. The only change: slides come from the database (the "slides" prop)
export default function PropertyCarousel({slides}: { slides: any[] }) {
    const [currentSlide, setCurrentSlide] = useState(0);
    const [nextSlide, setNextSlide] = useState<number | null>(null);
    const [transitioning, setTransitioning] = useState(false);
    const incomingRef = useRef<HTMLDivElement>(null);
    const count = slides.length;

    // Start the next transition after 5 seconds (only if there is more than 1 slide)
    useEffect(() => {
        if (transitioning || count < 2) return;
        const timer = setTimeout(() => {
            setNextSlide((currentSlide + 1) % count);
            setTransitioning(true);
        }, 5000);
        return () => clearTimeout(timer);
    }, [currentSlide, transitioning, count]);

    // Animate the incoming slide
    useEffect(() => {
        if (!transitioning || nextSlide === null || !incomingRef.current) return;
        const animation = gsap.fromTo(
            incomingRef.current,
            {clipPath: HIDDEN},
            {
                clipPath: VISIBLE,
                duration: 1.5,
                ease: "power3.inOut",
                onComplete: () => {
                    setCurrentSlide(nextSlide);
                    setNextSlide(null);
                    setTransitioning(false);
                },
            }
        );
        return () => {
            animation.kill();
        };
    }, [transitioning, nextSlide]);

    // Turns one database row into the HeroSlide you already designed
    const renderSlide = (i: number) => {
        const s = slides[i];
        if (!s) return null;
        const stats = [
            s.stat_beds && {icon: "/Simplification.jpg", label: s.stat_beds},
            s.stat_baths && {icon: "/Bathroom.jpg", label: s.stat_baths},
            s.stat_feature && {icon: s.feature_icon, label: s.stat_feature},
            Number(s.price) > 0 && {value: money(s.price), label: "For selling price"},
        ].filter(Boolean) as any[];

        const title = String(s.title).split("\n").map((line, n) => (
            <Fragment key={n}>{n > 0 && <br/>}{line}</Fragment>
        ));

        return <HeroSlide active={i} total={count} bg={s.image} location={s.location} title={title} stats={stats}/>;
    };

    if (count === 0) return <div className="h-svh min-h-[640px] w-full bg-[#172023]"/>;

    return (
        // svh = stable height on mobile browsers with collapsing URL bars
        <div className="relative h-svh min-h-[640px] w-full overflow-hidden">
            <div className="absolute inset-0 z-10">{renderSlide(currentSlide)}</div>

            {nextSlide !== null && (
                <div ref={incomingRef} className="absolute inset-0 z-20" style={{clipPath: HIDDEN}}>
                    {renderSlide(nextSlide)}
                </div>
            )}
        </div>
    );
}
