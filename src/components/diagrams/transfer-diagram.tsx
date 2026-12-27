"use client";

import { motion } from "motion/react";
import { useI18n } from "@/i18n/provider";
import { useDiagramMotion } from "./use-diagram-motion";

const CYCLE = 5;
/** Share of the cycle spent connecting; the file flows during the rest. */
const HANDSHAKE_END = 0.35;
const PACKET_COUNT = 4;

function Browser({ x, label }: { x: number; label: string }) {
  return (
    <g transform={`translate(${x} 112)`}>
      <rect width="84" height="56" rx="8" className="fill-background stroke-border" />
      <path d="M0 14H84" className="stroke-border" />
      {[8, 15, 22].map((cx) => (
        <circle key={cx} cx={cx} cy="7" r="2" className="fill-muted-foreground/50" />
      ))}
      <text x="42" y="39" textAnchor="middle" className="fill-foreground text-[11px] font-medium">
        {label}
      </text>
    </g>
  );
}

export function TransferDiagram() {
  const { t } = useI18n();
  const labels = t.diagrams.transfer;
  const { ref, animate } = useDiagramMotion();

  return (
    <svg ref={ref} viewBox="0 0 320 192" role="img" aria-label={labels.alt} className="w-full h-48 bg-muted/40">
      {/* Signaling: each browser talks to the server only to connect */}
      <path d="M58 112L124 42M262 112L196 42" fill="none" strokeDasharray="3 4" className="stroke-muted-foreground/60" />
      {/* Direct peer-to-peer channel */}
      <path d="M100 140H220" className="stroke-foreground/40" strokeWidth="1.5" />

      <rect x="92" y="14" width="136" height="30" rx="8" className="fill-background stroke-border" />
      <text x="160" y="33" textAnchor="middle" className="fill-foreground text-[11px] font-medium">
        {labels.server}
      </text>
      <text x="160" y="86" textAnchor="middle" className="fill-muted-foreground text-[10px]">
        {labels.handshake}
      </text>
      <text x="160" y="160" textAnchor="middle" className="fill-muted-foreground text-[10px]">
        {labels.direct}
      </text>

      <Browser x={16} label={labels.peerA} />
      <Browser x={220} label={labels.peerB} />

      {animate && (
        <>
          {[
            { cx: [58, 124], cy: [112, 42] },
            { cx: [262, 196], cy: [112, 42] },
          ].map(({ cx, cy }) => (
            <motion.circle
              key={cx[0]}
              r="3.5"
              className="fill-muted-foreground"
              initial={{ cx: cx[0], cy: cy[0], opacity: 0 }}
              animate={{ cx: [cx[0], cx[1], cx[0], cx[0]], cy: [cy[0], cy[1], cy[0], cy[0]], opacity: [1, 1, 0, 0] }}
              transition={{
                duration: CYCLE,
                times: [0, HANDSHAKE_END / 2, HANDSHAKE_END, 1],
                ease: "easeInOut",
                repeat: Infinity,
              }}
            />
          ))}
          {Array.from({ length: PACKET_COUNT }, (_, i) => {
            const start = HANDSHAKE_END + i * 0.09;
            const end = start + 0.3;
            return (
              <motion.rect
                key={i}
                y="135"
                width="10"
                height="10"
                rx="2"
                className="fill-emerald-500"
                initial={{ x: 100, opacity: 0 }}
                animate={{ x: [100, 100, 210, 210], opacity: [0, 1, 1, 0] }}
                transition={{
                  x: { duration: CYCLE, times: [0, start, end, 1], ease: "linear", repeat: Infinity },
                  opacity: { duration: CYCLE, times: [start - 0.01, start, end, end + 0.01], repeat: Infinity },
                }}
              />
            );
          })}
        </>
      )}
    </svg>
  );
}
