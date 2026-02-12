import { useEffect, useState } from "react";
import "../styles/hero.css";

const slogans = [
    "Engineering Africa’s Digital Future",
    "Powering Smart Schools",
    "Elite Web & AI Systems",
    "Digital Infrastructure for Tomorrow",
    "Where Innovation Meets Execution"
];

export default function Hero() {
    const [index, setIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setIndex((prev) => (prev + 1) % slogans.length);
        }, 2500);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="hero-container">
            <div className="hero-content">
                <h1 className="hero-title">
                    <span>Falcon</span> Digital
                </h1>

                <h2 className="hero-slogan">{slogans[index]}</h2>

                <p className="hero-sub">
                    We build high-performance websites, school platforms, AI systems and
                    digital products for African institutions that mean business.
                </p>

                <div className="hero-buttons">
                    <button className="btn primary">Start Your Project</button>
                    <button className="btn ghost">View Our Work</button>
                </div>
            </div>
        </div>
    );
}
