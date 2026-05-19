/**
 * GradientBackground — fixed, full-screen ambient glow layer.
 * Place as the first child of a relative-positioned wrapper.
 * pointer-events-none so it never blocks interaction.
 */
export function GradientBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* Near-black base */}
      <div className="absolute inset-0 bg-[oklch(0.10_0_0)]" />

      {/* Emerald blob — top-left */}
      <div
        className="absolute -left-64 -top-64 size-[600px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, oklch(0.696 0.17 162.48 / 0.18) 0%, transparent 70%)",
          filter: "blur(60px)",
        }}
      />

      {/* Emerald blob — bottom-right */}
      <div
        className="absolute -bottom-64 -right-64 size-[700px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, oklch(0.696 0.17 162.48 / 0.12) 0%, transparent 70%)",
          filter: "blur(80px)",
        }}
      />

      {/* Subtle center highlight */}
      <div
        className="absolute left-1/2 top-1/3 size-[400px] -translate-x-1/2 rounded-full"
        style={{
          background:
            "radial-gradient(circle, oklch(0.696 0.17 162.48 / 0.06) 0%, transparent 70%)",
          filter: "blur(40px)",
        }}
      />
    </div>
  );
}
