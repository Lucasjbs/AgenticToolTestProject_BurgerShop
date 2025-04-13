"use client"
import { useEffect, useRef, useState } from "react";
import Image from "next/image";

function ImageSlider() {

        // State for burger slider
        const [currentBurgerIndex, setCurrentBurgerIndex] = useState(0);
        const burgers = [
                            { src: "/burger1.png", label: "Avocado" },
                            { src: "/burger2.png", label: "Bacon deluxe" },
                            { src: "/burger3.png", label: "deluxe" },
        ];

        // Refs for the slider
        const sliderRef = useRef<HTMLDivElement>(null);
        const isDraggingRef = useRef(false);
        const startXRef = useRef(0);
        const scrollLeftRef = useRef(0);

        // Functions for burger slider
        const nextBurger = () => {
        setCurrentBurgerIndex((prev) => (prev + 1) % burgers.length);
        };

        const prevBurger = () => {
        setCurrentBurgerIndex((prev) => (prev - 1 + burgers.length) % burgers.length);
        };

        // Mouse event handlers for swiping
        const handleMouseDown = (e: React.MouseEvent) => {
        if (!sliderRef.current) return;
        
        isDraggingRef.current = true;
        startXRef.current = e.pageX;
        scrollLeftRef.current = currentBurgerIndex;
        
        // Change cursor to grabbing
        if (sliderRef.current) {
            sliderRef.current.style.cursor = 'grabbing';
        }
        };

        const handleMouseMove = (e: React.MouseEvent) => {
        if (!isDraggingRef.current || !sliderRef.current) return;
        
        // Calculate distance moved
        const x = e.pageX;
        const distance = startXRef.current - x;
        
        // Determine if we should change the slide (using a threshold)
        const threshold = 50; // px
        if (distance > threshold) {
            nextBurger();
            isDraggingRef.current = false;
        } else if (distance < -threshold) {
            prevBurger();
            isDraggingRef.current = false;
        }
        };

        const handleMouseUp = () => {
        isDraggingRef.current = false;
        if (sliderRef.current) {
            sliderRef.current.style.cursor = 'grab';
        }
        };

        const handleMouseLeave = () => {
        if (isDraggingRef.current) {
            handleMouseUp();
        }
        };

        // Touch event handlers for mobile
        const handleTouchStart = (e: React.TouchEvent) => {
        if (!sliderRef.current) return;
        
        isDraggingRef.current = true;
        startXRef.current = e.touches[0].pageX;
        scrollLeftRef.current = currentBurgerIndex;
        };

        const handleTouchMove = (e: React.TouchEvent) => {
        if (!isDraggingRef.current) return;
        
        const x = e.touches[0].pageX;
        const distance = startXRef.current - x;
        
        const threshold = 50;
        if (distance > threshold) {
            nextBurger();
            isDraggingRef.current = false;
        } else if (distance < -threshold) {
            prevBurger();
            isDraggingRef.current = false;
        }
        };

        const handleTouchEnd = () => {
        isDraggingRef.current = false;
        };

        useEffect(() => {
        // Set initial cursor style
        if (sliderRef.current) {
            sliderRef.current.style.cursor = 'grab';
        }
        }, []);

        return (
            <>
                <section className="hero-section">
                    <div className="hero-content">
                        <h2 className="hero-title">Our Top Sellers!</h2>
                        <p className="hero-subtitle">Order Now!</p>
                        <button className="browse-btn">Browse</button>
                    </div>
                    <div className="hero-image-container">
                        <div 
                            className="burger-image"
                            ref={sliderRef}
                            onMouseDown={handleMouseDown}
                            onMouseMove={handleMouseMove}
                            onMouseUp={handleMouseUp}
                            onMouseLeave={handleMouseLeave}
                            onTouchStart={handleTouchStart}
                            onTouchMove={handleTouchMove}
                            onTouchEnd={handleTouchEnd}
                        >
                            <Image 
                                    src={burgers[currentBurgerIndex].src}
                                    alt={`Delicious ${burgers[currentBurgerIndex].label} burger`}
                                    width={400}
                                    height={400}
                                    objectFit="cover"
                                    draggable={false}
                            />
                            <div className="burger-label">{burgers[currentBurgerIndex].label}</div>
                            <div className="slider-indicators">
                                {burgers.map((_, index) => (
                                                            <span 
                                                                    key={index} 
                                                                    className={`slider-dot ${index === currentBurgerIndex ? 'active' : ''}`}
                                                                    onClick={() => setCurrentBurgerIndex(index)}>
                                                            </span>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>
            </>
        );
    };

export default ImageSlider