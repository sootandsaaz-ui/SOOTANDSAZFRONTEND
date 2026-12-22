/** A part's photos: one fills the width; two sit side by side; three or more make a collage. */
export default function Collage({ images, alt }: { images: string[]; alt: string }) {
  if (!images.length) return null;
  const n = Math.min(images.length, 5);
  return (
    <div className={`collage collage-${n}`}>
      {images.slice(0, 5).map((src, i) => (
        <img key={src + i} src={src} alt={i === 0 ? alt : ""} loading="lazy" />
      ))}
    </div>
  );
}
