import { useEffect, useState } from "react";

export default function LoadingPage() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoaded(true);
    }, 3200);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      className={`fixed inset-0 bg-[#fefefe] flex items-center justify-center z-50 transition-transform duration-1000 ease-in-out ${
        loaded ? "-translate-y-full" : "translate-y-0"
      }`}
    >
      <div className="flex flex-col items-center">
        <h1 className="text-[42px] leading-[1.25] font-semibold text-[#1d1d1d] text-center max-w-[950px] tracking-[-0.02em]">
          I Design, because calling out the AI
          <br />
          Slop is frowned upon.
        </h1>

        <div className="mt-14 w-[470px] h-[14px] bg-[#ffdecc] rounded-full overflow-hidden">
          <div className="h-full bg-[#ffad80] rounded-full animate-loading"></div>
        </div>
      </div>
    </div>
  );
}