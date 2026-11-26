import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";

type Props = {
  title: string;
};

export const Intro = ({ title }: Props) => {
  const frame = useCurrentFrame();
  const shift = interpolate(frame, [0, 24], [36, 0], { extrapolateRight: "clamp" });
  const bar = interpolate(frame, [8, 36], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        background: "#1c1b19",
        color: "#f4f1ea",
        padding: "72px 80px 150px",
        justifyContent: "flex-end",
        fontFamily: "Songti SC, serif",
      }}
    >
      <div style={{ transform: `translateY(${shift}px)` }}>
        <div style={{ fontSize: 28, letterSpacing: 6, color: "#d6f25c" }}>2026</div>
        <h1 style={{ fontSize: 92, lineHeight: 1.05, margin: "16px 0 0", fontWeight: 650 }}>{title}</h1>
      </div>
      <div style={{ height: 8, width: `${bar * 280}px`, background: "#d6f25c", marginTop: 32 }} />
    </AbsoluteFill>
  );
};
