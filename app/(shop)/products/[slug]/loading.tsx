/** Shown at once while a product page loads. */
export default function Loading() {
  return (
    <div className="container page-pad" role="status" aria-label="Loading product">
      <div className="product">
        <div className="skel skel-photo" />
        <div className="details">
          <div className="skel skel-title" />
          <div className="skel skel-line short" />
          <div className="skel skel-line" />
          <div className="skel skel-line" />
          <div className="skel skel-button" />
        </div>
      </div>
    </div>
  );
}
