export const WATERMARK_TEXT = "LMS TRAVERSE";

export const WATERMARK_AMBIENT_GRADIENT =
  "linear-gradient(120deg, rgba(255,255,255,0.9) 0%, transparent 50%, rgba(52,211,153,0.3) 100%)";

export const WATERMARK_PARALLAX = {
  ambientFactor: 0.008,
  textFactor: 0.01,
} as const;

export const watermarkClasses = {
  ambientLayer: "pointer-events-none absolute inset-0 opacity-[0.02]",
  textContainer: "pointer-events-none absolute inset-0 flex items-center justify-center",
  text: "w-full select-none text-center text-[clamp(4rem,18vw,10rem)] font-black uppercase tracking-[0.4em] text-white/10",
} as const;
