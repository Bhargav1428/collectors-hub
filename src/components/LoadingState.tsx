export default function LoadingState() {
  return (
    <div className="loading-grid">
      {Array.from({
        length: 6,
      }).map((_, index) => (
        <div
          key={index}
          className="skeleton-card"
        >
          <div className="skeleton skeleton-image" />

          <div className="skeleton-content">
            <div className="skeleton skeleton-line small" />
            <div className="skeleton skeleton-line" />
            <div className="skeleton skeleton-line medium" />
          </div>
        </div>
      ))}
    </div>
  );
}