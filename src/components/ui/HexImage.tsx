export default function HexImage({
  label,
  gradientFrom,
  gradientTo,
}: {
  label: string;
  gradientFrom: string;
  gradientTo: string;
}) {
  return (
    <div
      className="hexagon flex h-40 w-40 items-center justify-center text-center text-sm font-bold text-white shadow-lg sm:h-48 sm:w-48"
      style={{
        background: `linear-gradient(135deg, ${gradientFrom}, ${gradientTo})`,
      }}
    >
      <span className="px-4">{label}</span>
    </div>
  );
}
