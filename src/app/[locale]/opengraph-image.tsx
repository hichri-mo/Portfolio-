import { DATA, t } from "@/data/resume";
import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = DATA.name;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

async function loadFont() {
  try {
    return await readFile(join(process.cwd(), "public/fonts/ClashDisplay-Semibold.ttf"));
  } catch {
    return null;
  }
}

export default async function Image({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const font = await loadFont();

  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          padding: 40,
          backgroundColor: "#ffffff",
        }}
      >
        <div
          style={{
            height: "100%",
            width: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: 56,
            backgroundColor: "#fafafa",
            border: "1px solid #e5e5e5",
            borderRadius: 16,
          }}
        >
          <div
            style={{
              width: 120,
              height: 120,
              borderRadius: 999,
              border: "4px solid #e5e5e5",
              backgroundColor: "#f5f5f5",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 44,
              fontWeight: 600,
              color: "#171717",
            }}
          >
            {DATA.initials}
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div
              style={{
                fontFamily: font ? "Clash Display" : undefined,
                fontSize: 64,
                fontWeight: 600,
                letterSpacing: "-0.02em",
                color: "#171717",
                marginBottom: 16,
              }}
            >
              {DATA.name}
            </div>
            <div style={{ fontSize: 28, color: "#525252", maxWidth: 900 }}>
              {t(DATA.description, locale)}
            </div>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: font
        ? [{ name: "Clash Display", data: font, weight: 600, style: "normal" }]
        : undefined,
    }
  );
}
