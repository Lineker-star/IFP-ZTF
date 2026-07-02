import Image from "next/image";

export default function HexImage({
  label,
  gradientFrom,
  gradientTo,
  imageSrc,
  imageAlt,
  priority,
}: {
  label: string;
  gradientFrom: string;
  gradientTo: string;
  imageSrc?: string;
  imageAlt?: string;
  priority?: boolean;
}) {
  return (
    <div
      className="hexagon relative flex h-40 w-40 items-center justify-center overflow-hidden text-center text-sm font-bold text-white shadow-lg sm:h-48 sm:w-48"
      style={{
        background: `linear-gradient(135deg, ${gradientFrom}, ${gradientTo})`,
      }}
    >
      {imageSrc ? (
        <Image
          src={imageSrc}
          alt={imageAlt ?? label}
          fill
          priority={priority}
          sizes="(min-width: 640px) 192px, 160px"
          className="object-cover"
        />
      ) : (
        <span className="px-4">{label}</span>
      )}
    </div>
  );
}
