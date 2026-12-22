"use client";

import { motion } from "motion/react";
import { useState } from "react";
import { useI18n } from "@/i18n/provider";
import { cn } from "@/lib/utils";
import { useDiagramMotion } from "./use-diagram-motion";

const SERVERS = [
  { x: 14, title: "Debian 13", services: ["Caddy", "Uptime Kuma", "ntfy", "Docker"], path: "M160 40V54H83V68" },
  { x: 168, title: "Proxmox VE 9", services: ["Gitea", "Woodpecker CI", "Coolify", "Mailpit"], path: "M160 40V54H237V68" },
] as const;

export function HomelabDiagram() {
  const { t } = useI18n();
  const labels = t.diagrams.homelab;
  const { ref, animate } = useDiagramMotion();
  const [active, setActive] = useState<string | null>(null);

  return (
    <svg ref={ref} viewBox="0 0 320 192" role="img" aria-label={labels.alt} className="w-full h-48 bg-muted/40">
      {SERVERS.map((server) => (
        <path key={server.title} d={server.path} fill="none" className="stroke-muted-foreground/60" />
      ))}
      <rect x="100" y="14" width="120" height="26" rx="13" className="fill-background stroke-border" />
      <text x="160" y="31" textAnchor="middle" className="fill-foreground text-[11px] font-medium">
        Tailscale · HTTPS
      </text>

      {SERVERS.map((server, serverIndex) => (
        <g
          key={server.title}
          onPointerEnter={() => setActive(server.title)}
          onPointerLeave={() => setActive(null)}
        >
          <rect
            x={server.x}
            y="68"
            width="138"
            height="94"
            rx="8"
            className={cn(
              "fill-background transition-colors",
              active === server.title ? "stroke-emerald-500" : "stroke-border",
            )}
          />
          <text x={server.x + 10} y="84" className="fill-foreground text-[11px] font-medium">
            {server.title}
          </text>
          {server.services.map((service, i) => (
            <g key={service} transform={`translate(${server.x + 14} ${100 + i * 16})`}>
              <motion.circle
                r="3"
                className="fill-emerald-500"
                animate={{ opacity: animate && active !== server.title ? [0.3, 1, 0.3] : 1 }}
                transition={
                  animate && active !== server.title
                    ? { duration: 2.4, delay: (serverIndex * 4 + i) * 0.25, repeat: Infinity }
                    : { duration: 0.2 }
                }
              />
              <text
                x="10"
                y="3.5"
                className={cn(
                  "text-[10px] transition-colors",
                  active === server.title ? "fill-foreground" : "fill-muted-foreground",
                )}
              >
                {service}
              </text>
            </g>
          ))}
        </g>
      ))}

      <text x="160" y="181" textAnchor="middle" className="fill-muted-foreground text-[10px]">
        {labels.caption}
      </text>

      {animate &&
        [83, 237].map((x, i) => (
          <motion.circle
            key={x}
            r="3"
            className="fill-emerald-500"
            initial={{ cx: 160, cy: 40, opacity: 0 }}
            animate={{ cx: [160, 160, x, x], cy: [40, 54, 54, 68], opacity: [0, 1, 1, 0] }}
            transition={{ duration: 1.8, delay: i * 0.9, repeatDelay: 0.6, ease: "linear", repeat: Infinity }}
          />
        ))}
    </svg>
  );
}
