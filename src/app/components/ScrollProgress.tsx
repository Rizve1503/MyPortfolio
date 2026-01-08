import { useState, useEffect } from "react";

export function ScrollProgress() {
  const [scrollPercentage, setScrollPercentage] = useState(0);

  useEffect(() => {
    const updateScrollPercentage = () => {
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
      const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scrolled = (scrollTop / scrollHeight) * 100;
      setScrollPercentage(scrolled);
    };

    window.addEventListener("scroll", updateScrollPercentage);
    updateScrollPercentage(); // Initial calculation

    return () => window.removeEventListener("scroll", updateScrollPercentage);
  }, []);

  return (
    <div className="fixed top-0 left-0 right-0 z-[100] h-1 bg-[#B8E3E9]/20">
      <div
        className="h-full bg-gradient-to-r from-[#2D7A8C] to-[#4F7C82] transition-all duration-150 shadow-lg shadow-[#2D7A8C]/30"
        style={{ width: `${scrollPercentage}%` }}
      />
    </div>
  );
}