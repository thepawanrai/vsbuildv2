import { useRef, useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { SmartImage } from './SmartImage';

interface BeforeAfterSliderProps {
  beforeImage: string;
  beforeAlt: string;
  beforeLabel: string;
  afterImage: string;
  afterAlt: string;
  afterLabel: string;
}

export function BeforeAfterSlider({
  beforeImage,
  beforeAlt,
  beforeLabel,
  afterImage,
  afterAlt,
  afterLabel,
}: BeforeAfterSliderProps) {
  const [position, setPosition] = useState(52);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const draggingRef = useRef(false);

  const updateFromClientX = (clientX: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0) return;
    const raw = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.max(4, Math.min(96, Math.round(raw))));
  };

  return (
    <div className="space-y-3">
      <div
        ref={containerRef}
        onPointerDown={(e) => {
          draggingRef.current = true;
          e.currentTarget.setPointerCapture(e.pointerId);
          updateFromClientX(e.clientX);
        }}
        onPointerMove={(e) => {
          if (draggingRef.current) {
            updateFromClientX(e.clientX);
          }
        }}
        onPointerUp={() => {
          draggingRef.current = false;
        }}
        onPointerCancel={() => {
          draggingRef.current = false;
        }}
        className="relative aspect-[16/10] w-full rounded-[24px] overflow-hidden border border-[#E5E8EC] dark:border-white/12 bg-[#0B0B0F] select-none touch-none cursor-ew-resize shadow-[0_18px_40px_-20px_rgba(11,11,15,0.22)]"
      >
        {/* After Image (Full Base) */}
        <SmartImage
          src={afterImage}
          alt={afterAlt}
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
        />

        {/* Before Image (Clipped Overlay) */}
        <div
          className="absolute inset-0 overflow-hidden pointer-events-none"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <SmartImage
            src={beforeImage}
            alt={beforeAlt}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Divider Line & Handle */}
        <div
          aria-hidden="true"
          className="absolute top-0 bottom-0 w-0.5 bg-[var(--brand-accent)] pointer-events-none shadow-sm"
          style={{ left: `${position}%` }}
        >
          <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[var(--brand-accent)] text-white shadow-lg flex items-center justify-center border-2 border-white">
            <MoveHorizontal className="w-4 h-4" />
          </div>
        </div>

        {/* Overlay Labels */}
        <div className="absolute bottom-3 left-3 bg-[#0B0B0F]/85 backdrop-blur-sm text-white text-xs font-semibold px-3.5 py-1.5 rounded-full pointer-events-none">
          {beforeLabel}
        </div>
        <div className="absolute bottom-3 right-3 bg-[var(--brand-accent)] text-white text-xs font-bold px-3.5 py-1.5 rounded-full pointer-events-none">
          {afterLabel}
        </div>
      </div>

      {/* Accessible Range Input for Keyboard Users */}
      <div className="flex items-center justify-between gap-4 text-xs text-[#2F3033] dark:text-[#D1D5DB]">
        <span>Drag slider or use keyboard arrows to compare</span>
        <input
          type="range"
          min={4}
          max={96}
          value={position}
          aria-label="Compare planning stage and completed space"
          onChange={(e) => setPosition(Number(e.target.value))}
          className="w-32 accent-[#0B0B0F] cursor-pointer"
        />
      </div>
    </div>
  );
}
