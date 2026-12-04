import { Children, useRef, useState } from "react";
import { Reveal } from "./Reveal";

const isPhoneScreen = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(max-width: 639px)").matches;

// Phones: a swipe slider with dots (less scrolling).
// Tablet and desktop: a normal grid, set with `gridClassName`.
// Pass as="ol" when the items are a real sequence (e.g. process steps).
const MobileSlider = ({
  children,
  label,
  as: List = "ul",
  gridClassName = "sm:grid-cols-2 lg:grid-cols-3",
}) => {
  const items = Children.toArray(children);
  const trackRef = useRef(null);
  const [active, setActive] = useState(0);

  // On phones, off-screen slides reveal when swiped in, so no stagger delay
  // there; a delay would leave the card blank for a moment after the swipe.
  const [isPhone] = useState(isPhoneScreen);

  const handleScroll = () => {
    const track = trackRef.current;
    if (!track || track.children.length < 2) return;

    const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 4;
    const step = track.children[1].offsetLeft - track.children[0].offsetLeft;
    const index = atEnd ? items.length - 1 : Math.round(track.scrollLeft / step);

    setActive(Math.min(Math.max(index, 0), items.length - 1));
  };

  const goTo = (index) => {
    const track = trackRef.current;
    if (!track) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollTo({
      left: track.children[index].offsetLeft - track.children[0].offsetLeft,
      behavior: reduce ? "auto" : "smooth",
    });
  };

  return (
    <div>
      <List
        ref={trackRef}
        onScroll={handleScroll}
        aria-label={label}
        className={`-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mx-0 sm:grid sm:overflow-visible sm:px-0 sm:pb-0 ${gridClassName}`}
      >
        {items.map((item, index) => (
          <li key={item.key ?? index} className="w-[85%] shrink-0 snap-start sm:w-auto">
            <Reveal delay={isPhone ? 0 : index * 100} className="h-full">
              <div
                className={`h-full transition-opacity duration-300 sm:opacity-100 ${
                  index === active ? "opacity-100" : "opacity-60"
                }`}
              >
                {item}
              </div>
            </Reveal>
          </li>
        ))}
      </List>

      {items.length > 1 && (
        <div className="mt-5 flex justify-center gap-2 sm:hidden">
          {items.map((item, index) => (
            <button
              key={item.key ?? index}
              type="button"
              onClick={() => goTo(index)}
              aria-label={`${label}: go to item ${index + 1} of ${items.length}`}
              aria-current={index === active ? "true" : undefined}
              className={`h-2 cursor-pointer rounded-full transition-all duration-300 ${
                index === active ? "w-6 bg-primary" : "w-2 bg-border"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default MobileSlider;