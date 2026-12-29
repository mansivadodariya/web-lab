'use client';

import React from 'react';
import { motion, useTransform } from 'framer-motion';

// A solid two-tier turntable seen from slightly above. The drawing is centred on the
// middle of the top face; circles are squashed by TILT to lie flat.
const TILT = 0.185;
const TOP = { r: 604, y: 0, h: 34 };
const BASE = { r: 640, y: 34, h: 22 };
const TICKS = 72;
const RIBS = 60;

/** The visible (front) half of a cylinder wall. */
const wall = ({ r, y, h }) => {
    const ry = r * TILT;
    return `M${-r} ${y}A${r} ${ry} 0 0 0 ${r} ${y}V${y + h}A${r} ${ry} 0 0 1 ${-r} ${y + h}Z`;
};

/** The front half of a circle lying at height y. */
const frontArc = (r, y) => `M${-r} ${y}A${r} ${r * TILT} 0 0 0 ${r} ${y}`;

const point = (r, a, y) => `${(Math.sin(a) * r).toFixed(1)} ${(y + Math.cos(a) * r * TILT).toFixed(1)}`;

export default function Platform({ className, turn, quarters }) {
    // marks on the top face, turned in perspective with the platform
    const dial = (major) => (t) => {
        let d = '';
        for (let i = 0; i < TICKS; i += 1) {
            if ((i % (TICKS / quarters) === 0) === major) {
                const a = (i / TICKS - t / quarters) * Math.PI * 2;
                d += `M${point(568, a, 0)}L${point(major ? 478 : 536, a, 0)}`;
            }
        }
        return d;
    };
    const ticks = useTransform(turn, dial(false));
    const marks = useTransform(turn, dial(true));

    // grooves cut in the wall; they travel round it as the platform turns
    const ribs = useTransform(turn, (t) => {
        let d = '';
        for (let i = 0; i < RIBS; i += 1) {
            const a = (i / RIBS - t / quarters) * Math.PI * 2;
            if (Math.cos(a) > 0.04) d += `M${point(TOP.r, a, 7)}v14`;
        }
        return d;
    });

    // one lit plate in the wall under each object
    const plates = useTransform(turn, (t) => {
        let d = '';
        for (let i = 0; i < quarters; i += 1) {
            const mid = ((i - t) / quarters) * Math.PI * 2;
            if (Math.cos(mid) > 0.12) {
                for (let k = -6; k <= 6; k += 1) {
                    d += `${k === -6 ? 'M' : 'L'}${point(TOP.r, mid + k * 0.018, 14)}`;
                }
            }
        }
        return d;
    });

    return (
        <svg className={className} viewBox="-680 -130 1360 340" aria-hidden="true">
            <defs>
                <radialGradient id="ovShadow">
                    <stop offset="0.72" stopColor="#0b1638" stopOpacity="0.42" />
                    <stop offset="0.88" stopColor="#0b1638" stopOpacity="0.14" />
                    <stop offset="1" stopColor="#0b1638" stopOpacity="0" />
                </radialGradient>
                <linearGradient id="ovWall" x1="0" x2="1">
                    <stop offset="0" stopColor="#050b20" />
                    <stop offset="0.14" stopColor="#1b3b8c" />
                    <stop offset="0.24" stopColor="#7fa6ee" />
                    <stop offset="0.32" stopColor="#17337c" />
                    <stop offset="0.55" stopColor="#0a1a4a" />
                    <stop offset="0.76" stopColor="#234aa6" />
                    <stop offset="0.83" stopColor="#5d88dc" />
                    <stop offset="0.9" stopColor="#132c6e" />
                    <stop offset="1" stopColor="#050b20" />
                </linearGradient>
                <linearGradient id="ovShade" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0.6" stopColor="#030714" stopOpacity="0" />
                    <stop offset="1" stopColor="#030714" stopOpacity="0.5" />
                </linearGradient>
                <linearGradient id="ovStep" x1="0" x2="1">
                    <stop offset="0" stopColor="#8fa9d6" />
                    <stop offset="0.24" stopColor="#ffffff" />
                    <stop offset="0.5" stopColor="#a9c0e8" />
                    <stop offset="0.82" stopColor="#f3f7ff" />
                    <stop offset="1" stopColor="#7f9ccd" />
                </linearGradient>
                <linearGradient id="ovFace" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stopColor="#c3d3ec" />
                    <stop offset="0.35" stopColor="#ffffff" />
                    <stop offset="0.62" stopColor="#dde8f7" />
                    <stop offset="1" stopColor="#b4c8e7" />
                </linearGradient>
                <radialGradient id="ovWell">
                    <stop offset="0" stopColor="#ffffff" />
                    <stop offset="0.7" stopColor="#e9f0fa" />
                    <stop offset="1" stopColor="#c9d8ee" />
                </radialGradient>
                <filter id="ovGlow" x="-10%" y="-60%" width="120%" height="220%">
                    <feGaussianBlur stdDeviation="5" />
                </filter>
            </defs>

            <ellipse cy="74" rx="678" ry="134" fill="url(#ovShadow)" />

            {/* lower tier */}
            <path d={wall(BASE)} fill="url(#ovWall)" />
            <path d={wall(BASE)} fill="url(#ovShade)" />
            <ellipse cy={BASE.y} rx={BASE.r} ry={BASE.r * TILT} fill="url(#ovStep)" />

            {/* light spilling from the seam between the tiers */}
            <path d={frontArc(TOP.r + 5, BASE.y + 2)} fill="none" stroke="#2f7bff" strokeWidth="11" filter="url(#ovGlow)" />

            {/* upper tier */}
            <path d={wall(TOP)} fill="url(#ovWall)" />
            <motion.path d={ribs} stroke="#030816" strokeOpacity="0.55" strokeWidth="2" />
            <motion.path d={plates} fill="none" stroke="#3b82f6" strokeWidth="12" opacity="0.7" filter="url(#ovGlow)" />
            <motion.path d={plates} fill="none" stroke="#a9ccff" strokeWidth="4" strokeLinecap="round" />
            <path d={frontArc(TOP.r, TOP.h - 1)} fill="none" stroke="#7db1ff" strokeWidth="3" />

            {/* top face: chrome bevel, face, dial, recessed middle */}
            <ellipse rx={TOP.r} ry={TOP.r * TILT} fill="url(#ovStep)" />
            <ellipse cy="1" rx={TOP.r - 12} ry={(TOP.r - 12) * TILT} fill="#6f8fc6" />
            <ellipse cy="2.5" rx={TOP.r - 14} ry={(TOP.r - 14) * TILT} fill="url(#ovFace)" />

            <motion.path d={ticks} stroke="#0d276f" strokeOpacity="0.32" strokeWidth="1.6" />
            <motion.path d={marks} stroke="#2563eb" strokeWidth="4" strokeLinecap="round" />

            <ellipse rx="392" ry={392 * TILT} fill="#7d9acb" />
            <ellipse cy="3" rx="389" ry={389 * TILT - 1} fill="url(#ovWell)" />
            <path d={frontArc(392, 1)} fill="none" stroke="#ffffff" strokeWidth="2" />
        </svg>
    );
}
