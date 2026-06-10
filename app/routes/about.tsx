import AboutCompany from "@components/ui/about/AboutCompany";
import Mission from "@components/ui/about/Mission";
import OurStore from "@components/ui/about/OurStore";
import Sustainability from "@components/ui/about/Sustainability";

export default function About() {
	return (
		<div className="mx-auto my-12 flex max-w-7xl flex-col gap-12 px-4 md:px-6">
			<AboutCompany />
			<OurStore />
			<Sustainability />
			<Mission />
		</div>
	);
}
