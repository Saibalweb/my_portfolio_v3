import { site } from "@/lib/site";

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

type OgCardProps = {
  eyebrow: string;
  title: string;
  subtitle?: string;
  meta?: string;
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

export function OgCard({ eyebrow, title, subtitle, meta }: OgCardProps) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        backgroundColor: "#0f131c",
        color: "#dfe2ef",
        padding: "64px 72px",
        fontFamily: "sans-serif",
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
        <div style={{ marginLeft: 18, fontSize: 26, color: "#9aa4bf" }}>saibal.dev</div>
      </div>

      <div style={{ display: "flex", flexDirection: "column" }}>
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
              color: "#9aa4bf",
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
          borderTop: "1px solid #283041",
          paddingTop: 24,
          fontSize: 22,
          color: "#9aa4bf",
        }}
      >
        <div style={{ display: "flex" }}>{clamp(meta ?? site.socialTitle, 72)}</div>
        <div style={{ display: "flex", color: "#4cd7f6" }}>saibal.dev</div>
      </div>
    </div>
  );
}
