import { services } from "@/data";

export default function Services() {
  return (
    <section id="services" className="section bg-tertiary">
      <div className="container mx-auto">
        {/* section title */}
        <div className="flex flex-col items-center text-center">
          <h2 className="section-title before:content-services relative before:absolute before:opacity-40 before:-top-8 before:-left-28 before:hidden before:lg:block">
            What I Do for Clients
          </h2>

          <p className="subtitle">
            I provide comprehensive digital solutions, from engineering custom,
            scalable web applications to implementing advanced technical SEO
            strategies that elevate your online presence and drive organic
            growth.
          </p>
        </div>

        {/* item grid  */}
        <div className="grid lg:grid-cols-4 gap-8">
          {services.map((service, index) => {
            const { icon, name, description } = service;
            return (
              <div className="bg-secondary p-6 rounded-2xl" key={index}>
                {/* icon */}
                <div className="text-accent rounded-sm w-12 h-12 flex justify-center items-center mb-10 text-[42px]">
                  {icon}
                </div>
                <h4 className="text-xl font-medium mb-2 text-white">{name}</h4>
                <p className="text-paragraph">{description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
