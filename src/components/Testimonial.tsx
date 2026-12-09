import { TESTIMONIAL } from "@/lib/site";

// A single real customer quote. No stars or ratings: we only show what we can back up with the actual words.
export function Testimonial() {
  return (
    <section className="section">
      <div className="wrap">
        <blockquote className="testimonial">
          <p>“{TESTIMONIAL.quote}”</p>
          <cite>{TESTIMONIAL.attribution}</cite>
        </blockquote>
      </div>
    </section>
  );
}
