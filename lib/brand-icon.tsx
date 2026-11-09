type BrandIconProps = {
  size: number;
};

export function BrandIcon({ size }: BrandIconProps) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#0891b2",
        color: "#ffffff",
        borderRadius: Math.round(size * 0.25),
        fontSize: Math.round(size * 0.6),
        fontWeight: 700,
        fontFamily: "sans-serif",
      }}
    >
      s.
    </div>
  );
}
