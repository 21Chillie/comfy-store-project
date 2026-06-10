import worldMapDark from "@assets/world-map-dark.webp";
import worldMapLight from "@assets/world-map-light.webp";
import { useAppSelector } from "@config/store";

// Continental Data
const CONTINENTS = [
  { name: "North America", count: 24, top: "25%", left: "15%" },
  { name: "South America", count: 12, top: "70%", left: "25%" },
  { name: "Europe", count: 70, top: "25%", left: "52%" },
  { name: "Africa", count: 21, top: "60%", left: "52%" },
  { name: "Asia", count: 85, top: "40%", left: "75%" },
  { name: "Oceania", count: 67, top: "75%", left: "85%" },
];

export default function WorldDotMap() {
  const theme = useAppSelector((state) => state.theme.theme);

  return (
    <div className="text-primary-content">
      {/* Map Container */}
      <div className="relative aspect-2/1 min-h-75 w-full">
        <figure>
          <img src={theme === "light" ? worldMapLight : worldMapDark} alt="image of world map" />
        </figure>

        {/* Continental Badges (Absolute Positioning) */}
        {CONTINENTS.map((continent) => (
          <div
            key={continent.name}
            style={{ top: continent.top, left: continent.left }}
            className="group absolute flex -translate-x-1/2 -translate-y-1/2 transform cursor-default flex-col items-center"
          >
            {/* Relative wrapper to contain the ping and the badge */}
            <div className="relative flex h-20 w-20 items-center justify-center md:h-24 md:w-24">
              {/* Animate ping */}
              <span className="bg-primary absolute inline-flex h-14 w-14 animate-ping rounded-full opacity-75 md:h-16 md:w-16"></span>

              <div className="bg-primary relative flex h-full w-full flex-col items-center justify-center rounded-full shadow-lg">
                <div className="px-1 text-center text-[10px] leading-tight font-bold md:text-xs">
                  {continent.name.split(" ").map((word, i) => (
                    <p key={i}>
                      {word}
                      <br />
                    </p>
                  ))}
                </div>
                <p className="text-sm font-black md:text-2xl">{continent.count}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
