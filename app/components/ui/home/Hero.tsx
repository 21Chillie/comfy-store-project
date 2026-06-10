import imgOverlayAbout from "@assets/hero-overlay-image.avif";

export default function Hero() {
  return (
    <section id="section-hero">
      <div
        className="hero min-h-[95vh]"
        style={{
          backgroundImage: `url(${imgOverlayAbout})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="hero-overlay bg-neutral/70"></div>
        <div className="hero-content text-neutral-content flex flex-col text-center">
          <div className="max-w-md">
            <h1 className="mb-5 text-4xl font-bold tracking-tighter md:text-5xl">
              Honest Design For Intentional Living.
            </h1>

            <p className="text-neutral-content text-lg leading-relaxed tracking-wide text-pretty">
              Discover our curated collection of appliances and furniture designed to last a
              lifetime.
            </p>
          </div>

          <button className="btn btn-primary">Explore our products</button>
        </div>
      </div>
    </section>
  );
}
