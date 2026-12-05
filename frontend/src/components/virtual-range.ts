export interface VirtualRange {
  start: number;
  end: number;
}

export function calculateVirtualRange(itemCount: number, scrollTop: number, viewportHeight: number, itemHeight: number, overscan = 4): VirtualRange {
  if (itemCount === 0) return { start: 0, end: 0 };
  const start = Math.max(0, Math.floor(scrollTop / itemHeight) - overscan);
  const visibleEnd = Math.ceil((scrollTop + viewportHeight) / itemHeight) + overscan;
  return { start, end: Math.min(itemCount, visibleEnd) };
}
