"use client";

import React, { useMemo } from "react";

interface FabricObjectLike {
  type?: string;
  left?: number;
  top?: number;
  width?: number;
  height?: number;
  radius?: number;
  fill?: string | null;
  stroke?: string | null;
  strokeWidth?: number;
  rx?: number;
  opacity?: number;
  x1?: number;
  y1?: number;
  x2?: number;
  y2?: number;
  text?: string;
  fontSize?: number;
  fontFamily?: string;
  fontWeight?: string | number;
  fontStyle?: string;
  textAlign?: string;
  path?: string;
  scaleX?: number;
  scaleY?: number;
}

interface TemplatePreviewProps {
  width: number;
  height: number;
  canvasJson?: Record<string, unknown> | string | null;
  thumbnail?: string | null;
  bgColor?: string;
  className?: string;
}

export function TemplatePreview({
  width,
  height,
  canvasJson,
  thumbnail,
  bgColor = "#FFFFFF",
  className = "",
}: TemplatePreviewProps) {
  const parsed = useMemo(() => {
    if (!canvasJson) return null;
    if (typeof canvasJson === "string") {
      try {
        return JSON.parse(canvasJson) as {
          background?: string;
          objects?: FabricObjectLike[];
        };
      } catch {
        return null;
      }
    }
    return canvasJson as {
      background?: string;
      objects?: FabricObjectLike[];
    };
  }, [canvasJson]);

  if (thumbnail && thumbnail.startsWith("data:image/")) {
    return (
      <div
        className={`relative overflow-hidden bg-slate-100 flex items-center justify-center ${className}`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={thumbnail}
          alt="Design preview"
          className="w-full h-full object-contain"
        />
      </div>
    );
  }

  const background =
    typeof parsed?.background === "string" ? parsed.background : bgColor;
  const objects = Array.isArray(parsed?.objects) ? parsed.objects : [];

  return (
    <div
      className={`relative overflow-hidden flex items-center justify-center ${className}`}
      style={{ backgroundColor: "#F1F3F6" }}
    >
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full h-full max-w-full max-h-full shadow-sm"
        preserveAspectRatio="xMidYMid meet"
      >
        <rect x={0} y={0} width={width} height={height} fill={background} />
        {objects.map((obj, idx) => {
          const type = (obj.type || "").toLowerCase();
          const opacity = obj.opacity ?? 1;

          if (type === "rect") {
            return (
              <rect
                key={idx}
                x={obj.left || 0}
                y={obj.top || 0}
                width={obj.width || 0}
                height={obj.height || 0}
                rx={obj.rx || 0}
                fill={obj.fill || "none"}
                stroke={obj.stroke || "none"}
                strokeWidth={obj.strokeWidth || 0}
                opacity={opacity}
              />
            );
          }

          if (type === "circle") {
            const r = obj.radius || 20;
            return (
              <circle
                key={idx}
                cx={(obj.left || 0) + r}
                cy={(obj.top || 0) + r}
                r={r}
                fill={obj.fill || "none"}
                stroke={obj.stroke || "none"}
                strokeWidth={obj.strokeWidth || 0}
                opacity={opacity}
              />
            );
          }

          if (type === "line") {
            const left = obj.left || 0;
            const top = obj.top || 0;
            const w = Math.abs((obj.x2 || 0) - (obj.x1 || 0));
            return (
              <line
                key={idx}
                x1={left}
                y1={top}
                x2={left + w}
                y2={top}
                stroke={obj.stroke || "#D4A843"}
                strokeWidth={obj.strokeWidth || 2}
                opacity={opacity}
              />
            );
          }

          if (type === "path" && typeof obj.path === "string") {
            return (
              <path
                key={idx}
                d={obj.path}
                transform={`translate(${obj.left || 0}, ${obj.top || 0}) scale(${
                  obj.scaleX || 1
                }, ${obj.scaleY || 1})`}
                fill={obj.fill || "#D4A843"}
                stroke={obj.stroke || "none"}
                strokeWidth={obj.strokeWidth || 0}
                opacity={opacity}
              />
            );
          }

          if (type === "textbox" || type === "i-text" || type === "text") {
            const lines = (obj.text || "").split("\n");
            const fontSize = obj.fontSize || 20;
            const boxWidth = obj.width || 200;
            const align = obj.textAlign || "left";
            const xPos =
              align === "center"
                ? (obj.left || 0) + boxWidth / 2
                : align === "right"
                ? (obj.left || 0) + boxWidth
                : obj.left || 0;
            const anchor =
              align === "center"
                ? "middle"
                : align === "right"
                ? "end"
                : "start";

            return (
              <text
                key={idx}
                x={xPos}
                y={(obj.top || 0) + fontSize * 0.9}
                textAnchor={anchor}
                fill={obj.fill || "#14181F"}
                fontSize={fontSize}
                fontFamily={obj.fontFamily || "sans-serif"}
                fontWeight={obj.fontWeight || "normal"}
                fontStyle={obj.fontStyle || "normal"}
                opacity={opacity}
              >
                {lines.slice(0, 8).map((line, li) => (
                  <tspan
                    key={li}
                    x={xPos}
                    dy={li === 0 ? 0 : fontSize * 1.3}
                  >
                    {line.slice(0, 65)}
                  </tspan>
                ))}
              </text>
            );
          }

          return null;
        })}
      </svg>
    </div>
  );
}
