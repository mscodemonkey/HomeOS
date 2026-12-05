import { useEffect, useMemo, useRef, useState, type ReactNode, type UIEvent } from "react";
import { calculateVirtualRange } from "./virtual-range";

interface VirtualListProps<T> {
  items: T[];
  itemHeight: number;
  mobileItemHeight?: number;
  height: number;
  ariaLabel: string;
  getKey: (item: T) => string;
  renderItem: (item: T, index: number) => ReactNode;
  className?: string;
}

export function VirtualList<T>({ items, itemHeight, mobileItemHeight, height, ariaLabel, getKey, renderItem, className = "" }: VirtualListProps<T>) {
  const container = useRef<HTMLDivElement>(null);
  const [scrollTop, setScrollTop] = useState(0);
  const [mobile, setMobile] = useState(() => typeof window !== "undefined" && typeof window.matchMedia === "function" && window.matchMedia("(max-width: 599px)").matches);

  useEffect(() => {
    if (typeof window.matchMedia !== "function") return;
    const media = window.matchMedia("(max-width: 599px)");
    const update = () => setMobile(media.matches);
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  const resolvedItemHeight = mobile && mobileItemHeight ? mobileItemHeight : itemHeight;
  const range = useMemo(() => calculateVirtualRange(items.length, scrollTop, height, resolvedItemHeight), [height, items.length, resolvedItemHeight, scrollTop]);
  const visibleItems = items.slice(range.start, range.end);

  const handleScroll = (event: UIEvent<HTMLDivElement>) => setScrollTop(event.currentTarget.scrollTop);

  return (
    <div ref={container} className={`virtual-list ${className}`.trim()} style={{ height }} onScroll={handleScroll} role="list" aria-label={ariaLabel} tabIndex={0}>
      <div className="virtual-list-space" style={{ height: items.length * resolvedItemHeight }}>
        {visibleItems.map((item, offset) => {
          const index = range.start + offset;
          return <div className="virtual-list-item" role="listitem" aria-posinset={index + 1} aria-setsize={items.length} key={getKey(item)} style={{ height: resolvedItemHeight, transform: `translateY(${index * resolvedItemHeight}px)` }}>{renderItem(item, index)}</div>;
        })}
      </div>
    </div>
  );
}
