
"use client";

import { motion, useReducedMotion } from "motion/react";

const nodes = [
  { x: 8, y: 20 },
  { x: 25, y: 11 },
  { x: 43, y: 20 },
  { x: 63, y: 10 },
  { x: 84, y: 22 },
  { x: 96, y: 15 },
  { x: 13, y: 48 },
  { x: 32, y: 39 },
  { x: 51, y: 48 },
  { x: 73, y: 39 },
  { x: 91, y: 52 },
  { x: 4, y: 78 },
  { x: 23, y: 69 },
  { x: 43, y: 84 },
  { x: 65, y: 70 },
  { x: 83, y: 84 },
  { x: 98, y: 73 },
];

const connections = [
  [0, 1], [1, 2], [2, 3], [3, 4], [4, 5],
  [0, 6], [1, 6], [1, 7], [2, 7], [2, 8],
  [3, 8], [3, 9], [4, 9], [4, 10], [5, 10],
  [6, 7], [7, 8], [8, 9], [9, 10],
  [6, 11], [6, 12], [7, 12], [7, 13],
  [8, 13], [8, 14], [9, 14], [9, 15],
  [10, 15], [10, 16],
  [11, 12], [12, 13], [13, 14], [14, 15], [15, 16],
];

const secondaryConnections = [
  [0, 7], [1, 8], [2, 9], [3, 10],
  [6, 13], [7, 14], [8, 15], [9, 16],
];

export function QuietGeometry() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="quiet-geometry" aria-hidden="true">
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="xMidYMid slice"
        className="geometry-svg"
        fill="none"
      >
        <g className="geometry-secondary">
          {secondaryConnections.map(([start, end], index) => (
            <line
              key={`secondary-${index}`}
              x1={nodes[start].x}
              y1={nodes[start].y}
              x2={nodes[end].x}
              y2={nodes[end].y}
            />
          ))}
        </g>

        <g className="geometry-primary">
          {connections.map(([start, end], index) => (
            <line
              key={`primary-${index}`}
              x1={nodes[start].x}
              y1={nodes[start].y}
              x2={nodes[end].x}
              y2={nodes[end].y}
            />
          ))}
        </g>

        <g className="geometry-points">
          {nodes.map((node, index) => (
            <circle
              key={`node-${index}`}
              cx={node.x}
              cy={node.y}
              r={index % 4 === 0 ? 0.65 : 0.42}
            />
          ))}
        </g>

        {!shouldReduceMotion && (
          <motion.g
            className="geometry-pulse"
            animate={{ opacity: [0.25, 0.9, 0.25] }}
            transition={{
              duration: 7,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            {[2, 7, 8, 9, 14].map((index) => (
              <circle
                key={`pulse-${index}`}
                cx={nodes[index].x}
                cy={nodes[index].y}
                r="1.15"
              />
            ))}
          </motion.g>
        )}
      </svg>

      {!shouldReduceMotion && (
        <motion.div
          className="geometry-glow"
          animate={{
            opacity: [0.35, 0.7, 0.35],
            scale: [0.96, 1.04, 0.96],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      )}
    </div>
  );
}
