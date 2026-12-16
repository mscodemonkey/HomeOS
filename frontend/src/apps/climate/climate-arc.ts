const ARC_CENTRE = 150;
const ARC_RADIUS = 116;
const ARC_START = 140;
const ARC_SWEEP = 260;
const ARC_END = ARC_START + ARC_SWEEP;

export function climateArcPoint(degrees: number) {
  const radians = degrees * Math.PI / 180;
  return { x: ARC_CENTRE + ARC_RADIUS * Math.cos(radians), y: ARC_CENTRE + ARC_RADIUS * Math.sin(radians) };
}

const arcStart = climateArcPoint(ARC_START);
const arcEnd = climateArcPoint(ARC_END);
export const climateArcPath = `M ${arcStart.x} ${arcStart.y} A ${ARC_RADIUS} ${ARC_RADIUS} 0 1 1 ${arcEnd.x} ${arcEnd.y}`;

export function climateArcAngle(progress: number): number { return ARC_START + progress * ARC_SWEEP; }

export function climateArcSample(x: number, y: number, minimum: number, maximum: number, step: number): { value: number; inGap: boolean } {
  let degrees = Math.atan2(y - ARC_CENTRE, x - ARC_CENTRE) * 180 / Math.PI;
  degrees = (degrees + 360) % 360;
  const inGap = degrees > 40 && degrees < ARC_START;
  if (inGap) degrees = degrees < 90 ? 40 : ARC_START;
  const unwrapped = degrees < ARC_START ? degrees + 360 : degrees;
  const progress = Math.min(1, Math.max(0, (unwrapped - ARC_START) / ARC_SWEEP));
  return { value: alignStep(minimum + progress * (maximum - minimum), minimum, maximum, step), inGap };
}

export function temperatureFromArcPoint(x: number, y: number, minimum: number, maximum: number, step: number): number { return climateArcSample(x, y, minimum, maximum, step).value; }

function alignStep(value: number, minimum: number, maximum: number, step: number): number { return Math.min(maximum, Math.max(minimum, Number((minimum + Math.round((value - minimum) / step) * step).toFixed(2)))); }
