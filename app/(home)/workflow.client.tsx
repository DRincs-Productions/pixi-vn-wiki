"use client";

import { motion, useReducedMotion } from "motion/react";
import { type ReactNode, useEffect, useRef, useState } from "react";
import styles from "./home.module.css";

function centerOf(element: HTMLElement, bounds: DOMRect) {
    const rect = element.getBoundingClientRect();
    return {
        x: rect.left + rect.width / 2 - bounds.left,
        y: rect.top + rect.height / 2 - bounds.top,
    };
}

export function Workflow({ children }: { children: ReactNode }) {
    const containerRef = useRef<HTMLDivElement>(null);
    const [path, setPath] = useState("");
    const reducedMotion = useReducedMotion();

    useEffect(() => {
        const container = containerRef.current;
        if (!container) return;
        const [first, second, third] = container.querySelectorAll<HTMLElement>(
            `.${styles.stepNumber}`,
        );
        if (!first || !second || !third) return;

        function updatePath() {
            if (!container) return;
            const bounds = container.getBoundingClientRect();
            const p1 = centerOf(first, bounds);
            const p3 = centerOf(third, bounds);
            const startCurl = "a 8 8 0 1 1 -0.1 0";
            const endCurl = "a 8 8 0 1 1 0.1 0";

            if (window.innerWidth < 768) {
                const railX = bounds.width - 16;
                setPath(`M ${railX} ${p1.y} ${startCurl} L ${railX} ${p3.y + 30} ${endCurl}`);
                return;
            }

            const p2 = centerOf(second, bounds);
            const span = p2.x - p1.x;
            const mid1 = { x: p1.x + span / 3, y: p1.y + 36 };
            const midpoint = { x: (p1.x + p2.x) / 2, y: p1.y + 12 };
            const mid2 = { x: p1.x + (2 * span) / 3, y: p2.y - 32 };
            const bulge = Math.min(110, window.innerWidth - bounds.left - p2.x - 6);
            const drop = (p3.y - p2.y) / 3;

            setPath(
                `M ${p1.x - 56} ${p1.y} ${startCurl} L ${p1.x} ${p1.y}` +
                    ` C ${mid1.x} ${mid1.y} ${mid1.x} ${mid1.y} ${midpoint.x} ${midpoint.y}` +
                    ` C ${mid2.x} ${mid2.y} ${mid2.x} ${mid2.y} ${p2.x} ${p2.y}` +
                    ` C ${p2.x + bulge} ${p2.y + drop} ${p3.x + bulge} ${p3.y - drop} ${p3.x} ${p3.y}` +
                    ` L ${p3.x} ${p3.y + 56} ${endCurl}`,
            );
        }

        updatePath();
        const observer = new ResizeObserver(updatePath);
        observer.observe(container);
        window.addEventListener("resize", updatePath);
        return () => {
            observer.disconnect();
            window.removeEventListener("resize", updatePath);
        };
    }, []);

    return (
        <div ref={containerRef} className={styles.workflowFrame}>
            <ol className={styles.workflow}>{children}</ol>
            {path && (
                <svg aria-hidden className={styles.workflowThread}>
                    <motion.path
                        d={path}
                        fill="none"
                        stroke="var(--color-brand-secondary)"
                        strokeOpacity={0.9}
                        strokeWidth={2.5}
                        strokeLinecap="round"
                        strokeDasharray="6 6"
                        animate={{ strokeDashoffset: reducedMotion ? 0 : [0, -24] }}
                        transition={{
                            duration: 2,
                            repeat: reducedMotion ? 0 : Infinity,
                            ease: "linear",
                        }}
                    />
                </svg>
            )}
        </div>
    );
}
