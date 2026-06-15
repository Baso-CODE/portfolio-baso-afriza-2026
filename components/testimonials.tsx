import TestimonialSlider from "./testimonialSlider";

export default function Testimonials() {
  return (
    <section id="testimonials" className="section bg-secondary">
      <div className="container mx-auto">
        <div className="flex flex-col items-center text-center">
          <h2 className="section-title before:content-testimonials relative before:absolute before:opacity-40 before:-top-8 before:-left-64 before:hidden before:lg:block">
            What People Say
          </h2>

          {/* Subtitle diperbarui untuk akurasi pengalaman dan konsistensi branding */}
          <p className="subtitle">
            With over two years of experience as a Full-Stack Web Developer and
            Technical SEO Specialist, I combine technical precision with
            strategic optimization to deliver impactful digital solutions. Here
            is what clients and colleagues have to say about our collaborations.
          </p>
        </div>
        <TestimonialSlider />
      </div>
    </section>
  );
}
