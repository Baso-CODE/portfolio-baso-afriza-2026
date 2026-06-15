import Image from "next/image";

export default function About() {
  return (
    <section id="about" className="section bg-secondary">
      <div className="container mx-auto">
        <div className="flex flex-col xl:flex-row gap-16 xl:gap-24 items-center xl:items-start">
          {/* --- SISI KIRI (FOTO & KETERANGAN) --- */}
          <div className="flex flex-col items-center xl:items-start w-full xl:w-auto">
            <Image
              className="object-cover h-full w-full max-w-141.5 rounded-2xl shadow-lg"
              src="/about3.jpg"
              width={700}
              height={700}
              alt="Baso Afriza visiting Meta Singapore"
            />
            {/* Keterangan Foto */}
            <div className="mt-4 flex items-start gap-2 max-w-141.5 text-left">
              <span className="text-xl">📸</span>
              <p className="text-sm text-paragraph italic leading-relaxed">
                Exploring the future of technology and innovation during a visit
                to the <strong>Meta Headquarters in Singapore (2024)</strong>.
              </p>
            </div>
          </div>

          {/* --- SISI KANAN (TEKS ABOUT ME) --- */}
          <div className="flex flex-col items-center text-center xl:items-start xl:text-left flex-1 mt-6 xl:mt-0">
            <div className="flex flex-col">
              <h2 className="text-3xl lg:text-4xl font-primary font-bold mb-3 text-white before:content-about relative before:absolute before:opacity-40 before:-top-8 before:-left-10 before:hidden before:lg:block">
                Baso Afriza
              </h2>
              {/* Subtitle diupdate sesuai title LinkedIn */}
              <p className="mb-4 text-accent font-medium">
                Full-Stack Web Developer & Technical SEO Specialist
              </p>

              <hr className="mb-8 opacity-10 border-paragraph w-full" />

              {/* Paragraf 1: Fokus pada keahlian dasar dan Tech Stack */}
              <p className="mb-5 text-paragraph leading-relaxed">
                I am a Full-Stack Web Developer and Technical SEO Specialist
                with a strong track record of architecting and maintaining
                sophisticated web applications. My technical proficiency spans
                the modern JavaScript ecosystem—including{" "}
                <strong>Next.js, TypeScript, Node.js, and Express.js</strong>
                —allowing me to engineer seamless end-to-end solutions that are
                both highly functional and optimized for search engines.
              </p>

              {/* Paragraf 2: Fokus pada pengalaman profesional dan mindset */}
              <p className="mb-8 text-paragraph leading-relaxed">
                From developing robust management dashboards for Goenakan
                Indonesia to driving impactful digital growth at Edumatrix
                Group, I bridge the gap between custom CMS development and
                advanced technical SEO strategies. Characterized by quick
                adaptability and a high capacity for learning, I am committed to
                delivering modern, results-driven digital experiences.
              </p>
            </div>

            {/* Tombol contact */}
            <a
              href="#contact"
              className="btn btn-md bg-accent hover:bg-accent-hover transition-all rounded-sm text-white flex items-center justify-center px-8 w-fit">
              Let&apos;s Collaborate
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
