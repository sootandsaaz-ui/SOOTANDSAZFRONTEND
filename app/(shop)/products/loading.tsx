/** Shown at once while the shop page loads. */
export default function Loading() {
  return (
    <div className="container wide shop" role="status" aria-label="Loading products">
      <div className="skel skel-title" />
      <div className="grid">
        {Array.from({ length: 8 }, (_, i) => (
          <div key={i}>
            <div className="skel skel-photo" />
            <div className="skel skel-line" />
            <div className="skel skel-line short" />
          </div>
        ))}
      </div>
    </div>
  );
}
