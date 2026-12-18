export default function PreviewLogoMark({
  accentHex,
  softBg,
  softBorder,
  size = "md",
}: {
  accentHex: string;
  softBg: string;
  softBorder: string;
  size?: "sm" | "md";
}) {
  const dim = size === "sm" ? "w-10 h-10" : "w-11 h-11";
  const svgDim = size === "sm" ? 22 : 24;

  return (
    <div
      style={{
        backgroundColor: softBg,
        borderColor: softBorder,
      }}
      className={`${dim} rounded-xl border-2 shadow-xs flex items-center justify-center shrink-0`}
      aria-hidden="true"
    >
      <svg
        width={svgDim}
        height={svgDim}
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M6 22L13.5 7H20L12.5 22H6Z"
          fill={accentHex}
        />
        <path
          d="M15.5 25L20.5 14.5H26L21 25H15.5Z"
          fill="#0f172a"
        />
        <circle cx="23.5" cy="9.5" r="3" fill={accentHex} />
      </svg>
    </div>
  );
}
