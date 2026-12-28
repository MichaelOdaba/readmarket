import { useEffect, useState } from "react";
import logo from "../assets/read_market_logo_transparent.png";

const isChristmasPeriod = (date: Date) =>
  (date.getMonth() === 11 && date.getDate() >= 1) ||
  (date.getMonth() === 0 && date.getDate() <= 6);

const getNextSeasonChange = (isChristmas: boolean, now: Date) => {
  if (isChristmas) {
    const januaryYear =
      now.getMonth() === 11 ? now.getFullYear() + 1 : now.getFullYear();
    return new Date(januaryYear, 0, 7);
  }

  return new Date(now.getFullYear(), 11, 1);
};

interface SeasonalLogoProps {
  alt?: string;
  className?: string;
}

const SeasonalLogo = ({
  alt = "Read Market logo",
  className = "",
}: SeasonalLogoProps) => {
  const [showChristmasHat, setShowChristmasHat] = useState(() =>
    isChristmasPeriod(new Date())
  );

  useEffect(() => {
    const now = new Date();
    const nextSeasonChange = getNextSeasonChange(showChristmasHat, now);
    const timeout = window.setTimeout(
      () => setShowChristmasHat(isChristmasPeriod(new Date())),
      Math.max(0, nextSeasonChange.getTime() - now.getTime())
    );

    return () => window.clearTimeout(timeout);
  }, [showChristmasHat]);

  return (
    <span className="relative inline-block shrink-0 align-middle">
      <img src={logo} alt={alt} className={`block ${className}`} />
      {showChristmasHat && (
        <svg
          aria-hidden="true"
          focusable="false"
          viewBox="0 0 48 36"
          className="pointer-events-none absolute left-[45%] top-[-5%] w-[30%] rotate-[-18deg] drop-shadow-sm"
        >
          <path
            d="M5 25c5-2 8-5 10-10C19 7 26 3 35 2c-3 8-1 15 8 19-9 6-25 8-38 4Z"
            fill="#c62828"
          />
          <path
            d="M5 25c9 3 25 2 38-4l3 5c-12 8-31 10-43 3l2-4Z"
            fill="#fff"
          />
          <circle cx="35" cy="3.5" r="3.5" fill="#fff" />
        </svg>
      )}
    </span>
  );
};

export default SeasonalLogo;
