/* eslint-disable @next/next/no-img-element */
import { site } from "@/lib/site";

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

type OgCardProps = {
  eyebrow: string;
  title: string;
  subtitle?: string;
  meta?: string;
  backgroundImage?: string;
};

function clamp(value: string, max: number) {
  if (value.length <= max) return value;
  return `${value.slice(0, max - 3).trimEnd()}...`;
}

function titleSize(title: string) {
  if (title.length > 72) return 46;
  if (title.length > 52) return 54;
  if (title.length > 36) return 64;
  return 76;
}

export function OgCard({ eyebrow, title, subtitle, meta, backgroundImage }: OgCardProps) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        position: "relative",
        overflow: "hidden",
        backgroundColor: "#0f131c",
        color: "#dfe2ef",
        fontFamily: "sans-serif",
      }}
    >
      {backgroundImage ? (
        <img
          alt=""
          height={ogSize.height}
          src={backgroundImage}
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            zIndex: 0,
          }}
          width={ogSize.width}
        />
      ) : null}
      {backgroundImage ? (
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            backgroundColor: "rgba(15,19,28,0.55)",
            backgroundImage:
              "linear-gradient(90deg, rgba(15,19,28,0.96) 0%, rgba(15,19,28,0.88) 45%, rgba(15,19,28,0.22) 100%)",
            zIndex: 1,
          }}
        />
      ) : null}
      {backgroundImage ? (
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            backgroundImage: "linear-gradient(0deg, rgba(15,19,28,0.95) 0%, rgba(15,19,28,0) 38%)",
            zIndex: 1,
          }}
        />
      ) : null}

      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          zIndex: 2,
        }}
      >
        <div style={{ display: "flex", alignItems: "center" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 64,
              height: 64,
              borderRadius: 16,
              backgroundColor: "#0891b2",
              color: "#ffffff",
              fontSize: 38,
              fontWeight: 700,
            }}
          >
            s.
          </div>
          <div style={{ marginLeft: 18, fontSize: 26, color: "#c7cede" }}>saibal.dev</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", maxWidth: 900 }}>
          <div
            style={{
              fontSize: 22,
              letterSpacing: "0.14em",
              color: "#4cd7f6",
              fontWeight: 600,
            }}
          >
            {clamp(eyebrow.toUpperCase(), 48)}
          </div>
          <div
            style={{
              marginTop: 18,
              fontSize: titleSize(title),
              lineHeight: 1.08,
              fontWeight: 700,
              letterSpacing: "-0.04em",
            }}
          >
            {clamp(title, 96)}
          </div>
          {subtitle ? (
            <div
              style={{
                marginTop: 22,
                fontSize: 30,
                lineHeight: 1.35,
                color: "#c7cede",
              }}
            >
              {clamp(subtitle, 150)}
            </div>
          ) : null}
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(223,226,239,0.18)",
            paddingTop: 24,
            fontSize: 22,
            color: "#c7cede",
          }}
        >
          <div style={{ display: "flex" }}>{clamp(meta ?? site.socialTitle, 72)}</div>
          <div style={{ display: "flex", color: "#4cd7f6" }}>saibal.dev</div>
        </div>
      </div>
    </div>
  );
}
