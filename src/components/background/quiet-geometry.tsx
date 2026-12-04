
"use client";

import { motion, useReducedMotion } from "motion/react";

const nodes = [
  { x: 8, y: 22 },
  { x: 28, y: 12 },
  { x: 47, y: 29 },
  { x: 72, y: 14 },
  { x: 91, y: 32 },
  { x: 17, y: 70 },
  { x: 43, y: 83 },
  { x: 67, y: 65 },
  { x: 88, y: 84 },
];

const lines = [
  [0, 1], [1, 2], [2, 3], [3, 4],
  [0, 5], [1, 2], [2, 6], [2, 7],
  [3, 7], [4, 8], [5, 6], [6, 7], [7, 8],
];

export function QuietGeometry() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="quiet-geometry" aria-hidden="true">
      <motion.svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="geometry-svg"
        initial={false}
        animate={
          shouldReduceMotion
            ? { opacity: 0.45 }
            : { opacity: [0.25, 0.5, 0.25] }
        }
        transition={{
          duration: 12,
          repeat: shouldReduceMotion ? 0 : Infinity,
          ease: "easeInOut",
        }}
      >
        {lines.map(([start, end], index) => (
          <line
            key={index}
            x1={nodes[start].x}
            y1={nodes[start].y}
            x2={nodes[end].x}
            y2={nodes[end].y}
            className="geometry-line"
          />
        ))}

        {nodes.map((node, index) => (
          <circle
            key={index}
            cx={node.x}
            cy={node.y}
            r="0.45"
            className="geometry-node"
          />
        ))}
      </motion.svg>
    </div>
  );
}
