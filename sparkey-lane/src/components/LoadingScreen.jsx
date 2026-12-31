
import { useEffect, useState } from "react";

function LoadingScreen({ onComplete }) {
  const [visible, setVisible] = useState(true);
  const [fadeOut, setFadeOut] = useState(false);

 useEffect(() => {
  sessionStorage.setItem("sparkeylane-loading-shown", "true");

  const fadeTimer = setTimeout(() => {
    setFadeOut(true);
  }, 1400);
    const removeTimer = setTimeout(() => {
      setVisible(false);
      onComplete();
    }, 1900);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(removeTimer);
    };
  }, [onComplete]);

  if (!visible) return null;

  return (
    <div
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center
        bg-[#0F0F0F] transition-opacity duration-500
        ${fadeOut ? "opacity-0" : "opacity-100"}`}
    >
      <img
        src="/Gemini_Generated_Image.png"
        alt="SparkeyLane"
className="w-40 xs:w-48 sm:w-56 md:w-64 lg:w-72 max-h-[45vh] object-contain"      />

      <div className="mt-8 h-[2px] w-28 overflow-hidden rounded-full bg-white/10">
        <div className="loading-progress h-full w-full origin-left bg-[#D4AF5A]" />
      </div>
    </div>
  );
}

export default LoadingScreen;
