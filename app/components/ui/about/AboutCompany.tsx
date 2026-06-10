import aboutImg1 from "@assets/about-image-1.webp";

export default function AboutCompany() {
  return (
    <>
      <section id="section-about-company">
        <header className="mb-12">
          <h1 className="text-base-content mb-4 text-4xl font-bold tracking-tighter md:text-5xl">
            The Art of <span className="text-primary">Quiet Intent</span>.
          </h1>

          <p className="max-w-3xl text-base leading-relaxed tracking-wide text-pretty md:text-lg">
            At COMFY, we believe furniture should do more than occupy space. It should anchor it.
            Our philosophy merges Scandi functionalism with a radical commitment to material
            honesty.
          </p>
        </header>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <figure className="md:row-span-2">
            <img
              src={aboutImg1}
              className="h-full w-full object-cover"
              alt="minimalist kitchen"
            />
          </figure>

          <div className="bg-primary text-primary-content flex items-end p-6">
            <div>
              <span className="text-sm font-medium">Foundation</span>
              <h3 className="mb-2 text-2xl font-bold tracking-tight md:text-3xl">
                Material Honesty
              </h3>
              <p className="text-primary-content/85 text-base leading-relaxed text-pretty md:text-lg">
                We don't hide grain. We don't mask knots. We celebrate the raw, structural truth of
                every fiber used in our pieces.{" "}
              </p>
            </div>
          </div>

          <div className="bg-accent text-accent-content flex items-end p-6">
            <div>
              <span className="text-sm font-medium">Philosophy</span>
              <h3 className="mb-2 text-2xl font-bold tracking-tight md:text-3xl">
                Built To Endure
              </h3>
              <p className="text-accent-content/85 text-base leading-relaxed text-pretty md:text-lg">
                Discover the philosophy behind COMFY where utility meets longevity in every
                material.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
