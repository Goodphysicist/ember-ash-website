type RoastCurveProps = {
  className?: string;
  stroke?: string;
  animate?: boolean;
};

/**
 * A stylized first/second-crack roast curve: temperature ramps, plateaus
 * at the turning point, then climbs again toward first crack. Used as the
 * site's recurring signature motif rather than decorative filler.
 */
export default function RoastCurve({
  className,
  stroke = "#E8834B",
  animate = true,
}: RoastCurveProps) {
  return (
    <svg
      viewBox="0 0 1000 260"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M0 220 C 90 210, 140 150, 210 140 C 280 130, 300 190, 360 195 C 430 200, 470 120, 560 95 C 650 70, 690 40, 780 35 C 860 30, 900 20, 1000 10"
        stroke={stroke}
        strokeWidth="2.5"
        strokeLinecap="round"
        className={animate ? "roast-path" : undefined}
      />
      <circle cx="210" cy="140" r="4" fill={stroke} />
      <circle cx="780" cy="35" r="4" fill={stroke} />
    </svg>
  );
}
