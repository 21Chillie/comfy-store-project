import { DraftingCompass, Drill, Hammer } from "lucide-react";
import toast from "react-hot-toast";

const ourMission = [
  {
    title: "The Dovetail",
    description:
      "Our signature interlocking joints require no screws or adhesives, ensuring longevity that spans generations.",
    icon: <Drill className="text-primary size-8" />,
  },

  {
    title: "Architectural Logic",
    description:
      "Each piece is mathematically optimized for weight distribution, resulting in a visual lightness that defies physics.",
    icon: <DraftingCompass className="text-primary size-8" />,
  },

  {
    title: "Hand Finished",
    description:
      "Final surfacing is performed by master artisans using organic oils, preserving the wood's ability to breathe.",
    icon: <Hammer className="text-primary size-8" />,
  },
];

export default function Mission() {
  return (
    <>
      <section id="section-company-mission">
        <header className="mb-8 text-center">
          <h2 className="text-3xl font-bold tracking-tighter md:text-4xl">
            Precision in Every Millimeter
          </h2>
        </header>

        <div className="grid grid-cols-3 gap-6">
          {ourMission.map((item) => {
            const { title, description, icon } = item;
            return (
              <article key={title} className="card bg-base-100 p-6">
                <span className="mb-4">{icon}</span>
                <h3 className="mb-2 text-2xl font-bold tracking-tighter md:text-3xl">{title}</h3>

                <p className="text-base-content/80 text-base leading-relaxed">{description}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section
        id="section subscribe"
        className="bg-primary text-primary-content flex items-center justify-between p-6"
      >
        <div>
          <h3 className="text-2xl font-semibold tracking-tight md:text-3xl">Join COMFY Mailist</h3>

          <p className="max-w-md text-pretty">
            Get exclusive early access to our limited-run drops and sustainable living insight
          </p>
        </div>

        <form>
          <div className="join">
            <input
              className="input join-item border-0 bg-gray-50 outline-0"
              placeholder="Enter your email here"
            />
            <button
              type="button"
              className="btn btn-accent"
              onClick={() => toast.success("You’ve been added to our mailing list")}
            >
              Subscribe
            </button>
          </div>
        </form>
      </section>
    </>
  );
}
