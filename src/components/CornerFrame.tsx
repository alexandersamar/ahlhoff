/**
 * Figma "img border" (hero / about photos): four L-shaped corners whose arms are 40/720 of the frame width.
 * Drawn with CSS borders instead of the scaled SVG export, so the line stays exactly 1px on every step
 * (a scaled SVG would thin it to 0.7px at 960 and 0.5px on phones). `className` positions the frame (it must
 * include `absolute`/`relative` so the corners size against it).
 */
export default function CornerFrame({ className = "", color = "border-blue" }: { className?: string; color?: string }) {
  const corner = `absolute aspect-square w-[5.556%] ${color}`;
  return (
    <div aria-hidden className={`pointer-events-none ${className}`}>
      <span className={`${corner} top-0 left-0 border-t border-l`} />
      <span className={`${corner} top-0 right-0 border-t border-r`} />
      <span className={`${corner} bottom-0 left-0 border-b border-l`} />
      <span className={`${corner} right-0 bottom-0 border-r border-b`} />
    </div>
  );
}
