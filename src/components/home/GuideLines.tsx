// Faint dashed lines down the page marking the six columns of the content
// grid (a 16px gutter between columns), behind everything. On small
// screens only the outer edges show.
export function GuideLines() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 flex justify-center"
    >
      <div className="pg-grid grid h-full grid-cols-6 gap-4">
        {Array.from({ length: 6 }, (_, i) => (
          <div key={i} className="pg-guide" />
        ))}
      </div>
    </div>
  );
}
