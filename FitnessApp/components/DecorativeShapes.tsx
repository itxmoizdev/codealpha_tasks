import Svg, { Circle, Ellipse, Path } from 'react-native-svg';

type SizeProps = {
  width: number | string;
  height: number | string;
};

export function BlobOutline({ width, height }: SizeProps) {
  return (
    <Svg width={width} height={height} viewBox="0 0 396.447 405.015" fill="none">
      <Path
        d="M228.643 393.365C198.952 397.091 163.369 410.126 135.027 400.599C106.685 391.072 70.3961 376.735 48.9874 355.853C27.5786 334.97 20.147 293.637 9.91954 265.533C-0.307893 237.429 -0.235595 216.327 2.7418 186.568C5.71919 156.809 18.3095 120.565 33.9026 95.0454C49.4957 69.5254 74.2473 55.4645 99.3675 39.2381C124.488 23.0118 153.185 13.0352 182.857 9.31632C212.529 5.59745 234.092 -4.56171 262.439 4.96361C290.786 14.4889 314.299 23.9925 335.707 44.8749C357.114 65.7574 380.669 99.1263 390.896 127.232C401.123 155.337 391.338 178.988 388.364 208.743C385.391 238.499 386.067 267.006 370.46 292.54C354.853 318.075 314.732 367.33 289.665 383.502C264.598 399.674 258.334 389.639 228.643 393.365Z"
        stroke="white"
        strokeWidth={2}
      />
    </Svg>
  );
}

export function OvalLarge({ width, height }: SizeProps) {
  return (
    <Svg width={width} height={height} viewBox="0 0 220 220" fill="none">
      <Circle cx={110} cy={110} r={108} stroke="white" strokeWidth={4} />
    </Svg>
  );
}

export function OvalSmall({ width, height }: SizeProps) {
  return (
    <Svg width={width} height={height} viewBox="0 0 120 120" fill="none">
      <Circle cx={60} cy={60} r={58} stroke="white" strokeWidth={4} />
    </Svg>
  );
}

export function PlanOval({ width, height }: SizeProps) {
  return (
    <Svg width={width} height={height} viewBox="0 0 56 56" fill="none">
      <Circle cx={28} cy={28} r={28} fill="#FF6079" />
    </Svg>
  );
}

export function TooltipBase({ width, height }: SizeProps) {
  return (
    <Svg width={width} height={height} viewBox="0 0 117.528 48" fill="none">
      <Path
        d="M5.52786 8C5.52786 3.58172 9.10959 0 13.5279 0H109.528C113.946 0 117.528 3.58172 117.528 8V40C117.528 44.4183 113.946 48 109.528 48H13.5279C9.10959 48 5.52786 44.4183 5.52786 40V20L1.10557 17.7889C-0.368525 17.0518 -0.368524 14.9482 1.10557 14.2111L5.52786 12V8Z"
        fill="#040415"
      />
    </Svg>
  );
}

export function EllipseBg({ width, height }: SizeProps) {
  return (
    <Svg width={width} height={height} viewBox="0 0 664 578" fill="none">
      <Ellipse cx={332} cy={289} rx={332} ry={289} fill="#FFE4E8" />
    </Svg>
  );
}
