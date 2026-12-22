/** Shown at once while a blog post loads. */
export default function Loading() {
  return (
    <div className="container page-pad post" role="status" aria-label="Loading the story">
      <div className="skel skel-title" />
      <div className="skel skel-line short" />
      <div className="skel skel-block" />
      <div className="skel skel-line" />
      <div className="skel skel-line" />
    </div>
  );
}
