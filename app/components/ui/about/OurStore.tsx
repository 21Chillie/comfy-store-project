import storeWorldDark from "@assets/store-world-dark.webp";
import storeWorldLight from "@assets/store-world-light.webp";
import WorldDotMap from "@components/StoreWorldMap";
import { useAppSelector } from "@config/store";
import { Circle } from "lucide-react";

const storeHistory = [
	{
		id: "store-history-1",
		item: (
			<p className="text-lg text-pretty" key={"store-history-1"}>
				<span className="text-primary font-bold">The first</span> COMFY store
				opened in 2001 in Jakarta, Indonesia.
			</p>
		),
	},

	{
		id: "store-history-2",
		item: (
			<p className="text-lg text-pretty" key={"store-history-2"}>
				The <span className="text-primary font-bold">most recent</span> store
				opened is in Texas, United States.
			</p>
		),
	},

	{
		id: "store-history-3",
		item: (
			<p className="text-lg text-pretty" key={"store-history-3"}>
				Indonesia has <span className="text-primary font-bold">the most</span>{" "}
				COMFY stores in the world.
			</p>
		),
	},
];

export default function OurStore() {
	const theme = useAppSelector((state) => state.theme.theme);

	return (
		<section id="section-store-world">
			<header className="text-center">
				<h2 className="text-3xl leading-relaxed font-bold tracking-tighter md:text-4xl">
					450 Comfy stores accross the world
				</h2>

				<p className="text-lg tracking-wide">Updated: 15 February 2025</p>
			</header>

			<figure className="my-8">
				<img
					className="hidden object-cover max-sm:block"
					src={theme === "light" ? storeWorldLight : storeWorldDark}
					alt=""
				/>

				<div className="max-sm:hidden">
					<WorldDotMap />
				</div>
			</figure>

			<div className="grid grid-cols-3 gap-4">
				{storeHistory.map((item) => {
					return (
						<article key={item.id} className="flex items-start gap-3">
							<Circle className="mt-1.5 size-4" />
							{item.item}
						</article>
					);
				})}
			</div>
		</section>
	);
}
