"use client";

import React, { useEffect, useState, useMemo } from "react";
import { cn } from "@/lib/utils";

/*
 * Vengeance UI: Perspective Grid.
 * Portfolio edits:
 *  - Theme tokens instead of fixed white/black, optional slow 3D drift.
 *  - Perf: grid lines are one background image on the plane, not a border on every tile. The tiles
 *    remain only as transparent, paint-free hit targets for the cursor trail (they paint only when lit).
 *  - Perf: the drift only tilts the plane (no scale change), so the large layer is rasterised once.
 *  - Perf: no preserve-3d. The plane and its tiles are flat, so they composite as one tilted layer;
 *    preserve-3d made the browser 3D-sort the whole tile tree every frame (home page idle went from
 *    about 35 to 43 fps on an Intel Iris Xe without it).
 */

interface PerspectiveGridProps {
    /** Additional CSS classes for the grid container */
    className?: string;
    /** Number of tiles per row/column (default: 40) */
    gridSize?: number;
    /** Whether to show the gradient overlay (default: true) */
    showOverlay?: boolean;
    /** Fade radius percentage for the gradient overlay (default: 80) */
    fadeRadius?: number;
    /** Slowly sway the grid in 3D (default: false) */
    drift?: boolean;
}

export function PerspectiveGrid({
    className,
    gridSize = 40,
    showOverlay = true,
    fadeRadius = 80,
    drift = false,
}: PerspectiveGridProps) {
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        const t = setTimeout(() => setMounted(true), 0);
        return () => clearTimeout(t);
    }, []);

    const tiles = useMemo(() => Array.from({ length: gridSize * gridSize }), [gridSize]);
    const cell = `calc(100% / ${gridSize})`;

    return (
        <div
            className={cn("relative w-full h-full overflow-hidden bg-transparent", className)}
            style={{ perspective: "2000px" }}
        >
            <div
                className={cn("grid-plane absolute w-[80rem] aspect-square grid origin-center", drift && "grid-drift")}
                style={{
                    left: "50%",
                    top: "50%",
                    transform: "translate(-50%, -50%) rotateX(30deg) rotateY(-5deg) rotateZ(20deg) scale(2)",
                    gridTemplateColumns: `repeat(${gridSize}, 1fr)`,
                    gridTemplateRows: `repeat(${gridSize}, 1fr)`,
                    backgroundImage: "linear-gradient(to right, var(--line) 1px, transparent 1px), linear-gradient(to bottom, var(--line) 1px, transparent 1px)",
                    backgroundSize: `${cell} ${cell}`,
                }}
            >
                {mounted && tiles.map((_, i) => <div key={i} className="tile" />)}
            </div>

            {showOverlay && (
                <div
                    className="absolute inset-0 pointer-events-none z-10"
                    style={{ background: `radial-gradient(circle, transparent 25%, var(--bg) ${fadeRadius}%)` }}
                />
            )}
        </div>
    );
}

export default PerspectiveGrid;
