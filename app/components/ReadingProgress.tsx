export function ReadingProgress() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-x-0 top-0 z-30 h-[2px] bg-transparent no-print"
    >
      <div className="lesefortschritt h-full origin-left bg-accent/80" />
    </div>
  );
}
