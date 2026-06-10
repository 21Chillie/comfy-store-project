export default function ColorSelector({
	colors,
	currentColor,
	setCurrentColor,
}: {
	colors: string[];
	currentColor: string;
	setCurrentColor: React.Dispatch<React.SetStateAction<string>>;
}) {
	return (
		<div className="mt-2 flex gap-x-1">
			{colors.map((col) => {
				return (
					<button
						key={col}
						type="button"
						className={`btn btn-square ${currentColor === col && "outline-accent outline-2"}`}
						style={{
							backgroundColor: col,
						}}
						onClick={() => setCurrentColor(col)}
					></button>
				);
			})}
		</div>
	);
}
