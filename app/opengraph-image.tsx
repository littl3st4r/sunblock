import { ImageResponse } from "next/og";
import { HERO, SITE } from "@/lib/content";
import { STAR } from "@/lib/sprites";

export const alt = SITE.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const PIXEL = 32;

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          background: "#283485",
          color: "#f0f5ff",
          padding: "0 72px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", width: 640 }}>
          <span style={{ fontSize: 40, color: "#ffd033" }}>{SITE.name}</span>
          <span style={{ fontSize: 68, lineHeight: 1.08, marginTop: 20 }}>
            {HERO.title}
          </span>
          <span style={{ fontSize: 28, marginTop: 32 }}>{new URL(SITE.url).host}</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          {STAR.map((row, y) => (
            <div key={y} style={{ display: "flex" }}>
              {[...row].map((cell, x) => (
                <div
                  key={x}
                  style={{
                    width: PIXEL,
                    height: PIXEL,
                    background: cell === "+" ? "#ffd033" : "transparent",
                  }}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    ),
    size
  );
}
