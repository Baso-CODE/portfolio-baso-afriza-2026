import Projects from "./projects";

export default function Portofolio() {
  return (
    <section id="portfolio" className="section bg-primary min-h-350">
      <div className="container mx-auto">
        <div className="flex flex-col items-center text-center">
          <h2 className="section-title before:content-portfolio relative before:absolute before:opacity-40 before:-top-8 before:-left-3/4 before:hidden before:lg:block">
            Featured Projects
          </h2>

          <p className="subtitle">
            Explore a curated selection of my recent work, ranging from scalable
            full-stack web applications to advanced technical SEO
            implementations. Each project reflects my commitment to building
            seamless, end-to-end solutions that drive digital growth and solve
            complex business challenges.
          </p>
        </div>
        <Projects />
      </div>
    </section>
  );
}
