/** Shown at once while an order loads. */
export default function Loading() {
  return (
    <div className="container narrow page-pad" role="status" aria-label="Loading your order">
      <div className="skel skel-title" />
      <div className="skel skel-line" />
      <div className="skel skel-block" />
      <div className="skel skel-block" />
    </div>
  );
}
