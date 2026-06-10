export default function SectionHeader({
	heading,
	description,
}: {
	heading?: string;
	description?: string;
}) {
	return (
		<header className="space-y-3">
			{heading && (
				<h1 className="md:text-4xl font-bold text-3xl tracking-tight">
					{heading}
				</h1>
			)}

			<p className="text-base-content/80 text-base leading-relaxed text-pretty">
				{description}
			</p>
		</header>
	);
}
