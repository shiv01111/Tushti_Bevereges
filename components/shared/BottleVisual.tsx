import Image from "next/image";
import SquareBottle from "./SquareBottle";

interface BottleVisualProps {
  photo?: string;
  color: string;
  colorDark?: string;
  flavour: string;
  emoji: string;
  volume?: string;
  /** SVG width / framed-photo height driver */
  size?: number;
  className?: string;
  rounded?: boolean;
}

/**
 * Renders the real product photo (framed) when available,
 * otherwise falls back to the drawn SquareBottle SVG so every
 * flavour shows a consistent bottle.
 */
export default function BottleVisual({
  photo,
  color,
  colorDark,
  flavour,
  emoji,
  volume = "250ml",
  size = 150,
  className = "",
  rounded = true,
}: BottleVisualProps) {
  if (photo) {
    return (
      <div
        className={`relative overflow-hidden ${rounded ? "rounded-2xl" : ""} ${className}`}
        style={{
          width: size * 1.15,
          height: size * 1.8,
          boxShadow: "0 18px 40px rgba(0,0,0,0.22)",
        }}
      >
        <Image
          src={photo}
          alt={`Tushti ${flavour} Juice real product bottle`}
          fill
          sizes="(max-width: 768px) 50vw, 300px"
          className="object-cover"
          style={{ objectPosition: "center 35%" }}
        />
        {/* subtle premium overlay for legibility / cohesion */}
        <div
          className="absolute inset-0"
          style={{ background: `linear-gradient(180deg, transparent 55%, ${colorDark || color}22 100%)` }}
        />
        <span className="absolute bottom-2 right-2 px-2 py-0.5 rounded-full text-[10px] font-bold text-white"
          style={{ background: "rgba(0,0,0,0.45)", backdropFilter: "blur(4px)" }}>
          {volume}
        </span>
      </div>
    );
  }

  return (
    <SquareBottle
      color={color}
      colorDark={colorDark}
      flavour={flavour}
      emoji={emoji}
      volume={volume}
      width={size}
      className={className}
    />
  );
}
