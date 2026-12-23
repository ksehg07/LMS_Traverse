"use client";

import { motion } from "framer-motion";
import { useWatermarkParallax } from "../hooks/useWatermarkParallax";
import {
  WATERMARK_AMBIENT_GRADIENT,
  WATERMARK_PARALLAX,
  WATERMARK_TEXT,
  watermarkClasses,
} from "../styles/watermarkStyles";

export interface FloatingWatermarkProps {
  /** Enables slow continuous ambient floating drift (used on /services). */
  continuousDrift?: boolean;
  /** Uses fixed viewport positioning so the watermark stays visible while scrolling. */
  fixed?: boolean;
}

export default function FloatingWatermark({ continuousDrift = false, fixed = false }: FloatingWatermarkProps) {
  const mousePosition = useWatermarkParallax();

  const ambientClassName = fixed
    ? watermarkClasses.ambientLayer.replace("absolute", "fixed z-0")
    : watermarkClasses.ambientLayer;

  const containerClassName = fixed
    ? watermarkClasses.textContainer.replace("absolute", "fixed z-0 overflow-hidden")
    : watermarkClasses.textContainer;

  return (
    <>
      <div
        aria-hidden="true"
        className={ambientClassName}
        style={{
          backgroundImage: WATERMARK_AMBIENT_GRADIENT,
          transform: `translate(${mousePosition.x * WATERMARK_PARALLAX.ambientFactor}px, ${mousePosition.y * WATERMARK_PARALLAX.ambientFactor}px)`,
        }}
      />
      <div aria-hidden="true" className={containerClassName}>
        {continuousDrift ? (
          <motion.div
            className="w-full"
            animate={{ x: [-18, 18, -18], y: [-10, 10, -10] }}
            transition={{ duration: 24, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
          >
            <div
              className={watermarkClasses.text}
              style={{
                transform: `translate(${mousePosition.x * WATERMARK_PARALLAX.textFactor}px, ${mousePosition.y * WATERMARK_PARALLAX.textFactor}px)`,
              }}
            >
              {WATERMARK_TEXT}
            </div>
          </motion.div>
        ) : (
          <div
            className={watermarkClasses.text}
            style={{
              transform: `translate(${mousePosition.x * WATERMARK_PARALLAX.textFactor}px, ${mousePosition.y * WATERMARK_PARALLAX.textFactor}px)`,
            }}
          >
            {WATERMARK_TEXT}
          </div>
        )}
      </div>
    </>
  );
}
