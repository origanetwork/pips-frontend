"use client";

import Image from 'next/image';
import React, { useState, useEffect, useRef, ReactNode } from 'react';
import styled, { keyframes } from 'styled-components';

// Keyframes for animations
const glowAnimation = keyframes`
    0% { opacity: 0; }
    3% { opacity: 1; }
    10% { opacity: 0; }
    12% { opacity: 0.7; }
    16% { opacity: 0.3; animation-timing-function: var(--ease); }
    100% { opacity: 1; animation-timing-function: var(--ease); }
`;

const glowOffAnimation = keyframes`
    to { opacity: 0; }
`;

// Styled component for the card
const CardContainer = styled.aside<{ $isOpen: boolean; $position: { x: number; y: number }; $variant: 'menu' | 'static'; }>`
    --hue1: 255;
    --hue2: 222;
    --border: 1px;
    --border-color: hsl(var(--hue2), 12%, 20%);
    --radius: 22px;
    --ease: cubic-bezier(0.5, 1, 0.89, 1);

    font-family: 'Asap', sans-serif;
    color: #737985;
    
    position: ${({ $variant }) => ($variant === 'menu' ? 'fixed' : 'relative')};
    top: ${({ $variant, $position }) => ($variant === 'menu' ? `${$position.y}px` : 'auto')};
    left: ${({ $variant, $position }) => ($variant === 'menu' ? `${$position.x}px` : 'auto')};
    width: ${({ $variant }) => ($variant === 'menu' ? 'auto' : '100%')};
    min-width: 275px;
    border-radius: var(--radius);
    border: var(--border) solid var(--border-color);
    padding: 1em;
    background: linear-gradient(235deg, hsl(var(--hue1) 50% 10% / 0.8), hsl(var(--hue1) 50% 10% / 0) 33%), 
                linear-gradient(45deg, hsl(var(--hue2) 50% 10% / 0.8), hsl(var(--hue2) 50% 10% / 0) 33%), 
                linear-gradient(hsl(220deg 25% 4.8% / 0.66));
    backdrop-filter: blur(12px);
    box-shadow: hsl(var(--hue2) 50% 2%) 0px 10px 16px -8px, hsl(var(--hue2) 50% 4%) 0px 20px 36px -14px;

    visibility: ${({ $variant, $isOpen }) => ($variant === 'menu' ? ($isOpen ? 'visible' : 'hidden') : 'visible')};
    opacity: ${({ $variant, $isOpen }) => ($variant === 'menu' ? ($isOpen ? 1 : 0) : 1)};
    pointer-events: ${({ $variant, $isOpen }) => ($variant === 'menu' ? ($isOpen ? 'auto' : 'none') : 'auto')};
    filter: ${({ $variant, $isOpen }) => ($variant === 'menu' ? ($isOpen ? 'blur(0px)' : 'blur(4px)') : 'blur(0px)')};
    transition: ${({ $variant }) => ($variant === 'menu' ? 'visibility 0s, opacity 0.25s, filter 0.25s' : 'none')};
    transition-timing-function: var(--ease);
    transition-delay: ${({ $variant, $isOpen }) => ($variant === 'menu' ? ($isOpen ? '0s' : '0.5s, 0s, 0s') : '0s')};

    &::before, &::after, .glow, .shine {
        animation: ${({ $variant, $isOpen }) => ($variant === 'menu' ? ($isOpen ? glowAnimation : glowOffAnimation) : glowAnimation)} 1s var(--ease) both;
    }
    
    .shine { animation-duration: 2s; }
    .glow { animation-delay: 0.2s; }
    .glow-bright { animation-delay: 0.1s; animation-duration: 1.5s; }
    .shine-bottom { animation-delay: 0.1s; animation-duration: 1.8s; }
    .glow-bottom { animation-delay: 0.3s; }
    .glow-bright.glow-bottom { animation-delay: 0.3s; animation-duration: 1.1s; }
`;

const Shine = styled.span`
    pointer-events: none;
    border-radius: 0;
    border-top-right-radius: inherit;
    border-bottom-left-radius: inherit;
    border: 1px solid transparent;
    width: 75%;
    height: auto;
    aspect-ratio: 1;
    display: block;
    position: absolute;
    z-index: 1;
    --start: 12%;
    background: conic-gradient(
        from var(--conic, -45deg) at center in oklch,
        transparent var(--start,0%), hsl( var(--hue), var(--sat,80%), var(--lit,60%)), transparent  var(--end,50%) 
    ) border-box;
    mask: linear-gradient(transparent), linear-gradient(black);
    mask-repeat: no-repeat;
    mask-clip: padding-box, border-box;
    mask-composite: subtract;

    &.shine-top {
        --hue: var(--hue1);
        right: calc(var(--border) * -1);
        top: calc(var(--border) * -1);
    }
    &.shine-bottom {
        --hue: var(--hue2);
        --conic: 135deg;
        top: auto;
        bottom: calc(var(--border) * -1);
        left: calc(var(--border) * -1);
        right: auto;
    }
`;

const Glow = styled.span`
    pointer-events: none;
    border-top-right-radius: calc(var(--radius) * 2.5);
    border-bottom-left-radius: calc(var(--radius) * 2.5);
    border: calc(var(--radius) * 1.25) solid transparent;
    inset: calc(var(--radius) * -2);
    width: 75%;
    aspect-ratio: 1;
    display: block;
    position: absolute;
    mask: url('https://assets.codepen.io/13471/noise-base.png');
    mask-mode: luminance;
    mask-size: 29%;
    opacity: 1;
    filter: blur(12px) saturate(1.25) brightness(0.5);
    mix-blend-mode: plus-lighter;
    z-index: 3;

    &.glow-top {
        --hue: var(--hue1);
        left: auto;
        bottom: auto;
    }
    &.glow-bottom {
        --hue: var(--hue2);
        --conic: 135deg;
        inset: calc(var(--radius) * -2);
        top: auto;
        right: auto;
    }

    &::before, &::after {
        content: "";
        position: absolute;
        inset: 0;
        border: inherit;
        border-radius: inherit;
        background: conic-gradient(
            from var(--conic, -45deg) at center in oklch,
            transparent var(--start,0%), hsl( var(--hue), var(--sat,95%), var(--lit,60%)), transparent  var(--end,50%) 
        ) border-box;
        mask: linear-gradient(transparent), linear-gradient(black);
        mask-repeat: no-repeat;
        mask-clip: padding-box, border-box;
        mask-composite: subtract;
        filter: saturate(2) brightness(1);
    }

    &::after {
        --lit: 70%;
        --sat: 100%;
        --start: 15%;
        --end: 35%;
        border-width: calc(var(--radius) * 1.75);
        border-radius: calc(var(--radius) * 2.75);
        inset: calc(var(--radius) * -0.25);
        z-index: 4;
        opacity: 0.75;
    }

    &.glow-bright {
        --lit: 80%;
        --sat: 100%;
        --start: 13%;
        --end: 37%;
        border-width: 5px;
        border-radius: calc(var(--radius) + 2px);
        inset: -7px;
        filter: blur(2px) brightness(0.66);
        &::after { content: none; }
        &.glow-top { left: auto; }
        &.glow-bottom { inset: -7px; right: auto; top: auto; }
    }
`;

const InnerContainer = styled.div`
    display: flex;
    flex-direction: column;
    gap: 0.5em;
    font-size: 0.875rem;
    position: relative;
    z-index: 10;
`;

interface NeonCardProps {
    children: ReactNode;
    header?: ReactNode;
    image?: string; // URL for an image
    variant?: 'menu' | 'static';
    hue1?: number;
    hue2?: number;
    className?: string;
    contentClassName?: string;
    style?: React.CSSProperties;
}

const NeonCard: React.FC<NeonCardProps> = ({ children, header, image, variant = 'static', hue1, hue2, className, contentClassName, style }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [position, setPosition] = useState({ x: 0, y: 0 });
    const cardRef = useRef<HTMLElement>(null);

    useEffect(() => {
        if (variant !== 'menu') return;

        const handleContextMenu = (event: MouseEvent) => {
            event.preventDefault();
            if (cardRef.current) {
                const menuBox = cardRef.current.getBoundingClientRect();
                const bodyBox = { width: window.innerWidth, height: window.innerHeight };
                const target = { x: event.clientX, y: event.clientY };
                const padding = { x: 30, y: 20 };

                if (target.x + menuBox.width >= bodyBox.width - padding.x) {
                    target.x = bodyBox.width - menuBox.width - padding.x;
                }
                if (target.y + menuBox.height >= bodyBox.height - padding.y) {
                    target.y = bodyBox.height - menuBox.height - padding.y;
                }
                
                setPosition(target);
                setIsOpen(true);
            }
        };

        const handleClickOutside = (event: MouseEvent) => {
            if (cardRef.current && !cardRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };

        document.addEventListener('contextmenu', handleContextMenu);
        document.addEventListener('pointerdown', handleClickOutside);

        return () => {
            document.removeEventListener('contextmenu', handleContextMenu);
            document.removeEventListener('pointerdown', handleClickOutside);
        };
    }, [variant]);

    const computedOpen = variant === 'menu' ? isOpen : true;
    const cssVars: React.CSSProperties = {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        ...(hue1 != null ? ({ ['--hue1' as any]: hue1 } as React.CSSProperties) : {}),
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        ...(hue2 != null ? ({ ['--hue2' as any]: hue2 } as React.CSSProperties) : {}),
    };

    return (
        <CardContainer
            ref={cardRef}
            $isOpen={computedOpen}
            $position={position}
            $variant={variant}
            className={className}
            style={{ ...cssVars, ...style }}
        >
            <Shine className="shine shine-top" />
            <Shine className="shine shine-bottom" />
            <Glow className="glow glow-top" />
            <Glow className="glow glow-bottom" />
            <Glow className="glow glow-bright glow-top" />
            <Glow className="glow glow-bright glow-bottom" />
            
            <InnerContainer className={contentClassName}>
                {header && <header>{header}</header>}
                {image && <Image src={image} alt="Card visual" style={{ maxWidth: '100%', borderRadius: '8px' }} />}
                {children}
            </InnerContainer>
        </CardContainer>
    );
}
;

export default NeonCard;