import { useState } from "react";
import happy from "../assets/happy.png";
import angry from "../assets/angry.png";

export default function HeroPage() {
  const [hovered, setHovered] = useState(false);

  return (
    <section className="min-h-screen w-full bg-[#fefefe] flex flex-col ">

      {/* NAVBAR */}
      <nav className="w-full border-b border-[#bdbdbd]">
        <div className="max-w-[1380px] mx-auto h-20 flex items-center justify-between px-6 md:px-20">
          <h2 className="text-[18px] md:text-[20px] text-[#3a3a3a]">
            Mrinal Kumar
          </h2>

          <div className="flex gap-6 md:gap-10 text-[16px] md:text-[18px] text-[#4a4a4a]">
            <a href="#">Works</a>
            <a href="#">Barely Jokes</a>
            <a href="#">Contacts</a>
          </div>
        </div>
      </nav>

      {/* MAIN CONTAINER */}
      <div className="w-full max-w-[1380px] mx-auto flex flex-col items-center border-x border-[#bdbdbd] px-6 md:px-20 flex-1">

        {/* TEXT */}
        <div className="flex flex-col items-center text-center pt-16 md:pt-24">
          <h1 className="text-[36px] sm:text-[52px] md:text-[72px] lg:text-[86px] font-medium text-[#111] leading-tight">
            Senior Product Designer
          </h1>

          <h3 className="mt-6 md:mt-10 text-[18px] sm:text-[24px] md:text-[34px] tracking-[0.15em] text-[#f28a50] font-medium">
            NITRO COMMERCE
          </h3>

          <p className="mt-2 text-[16px] md:text-[22px] text-[#f28a50]">
            ◎ Gurgaon
          </p>
        </div>

        {/* CHARACTER */}
        <div
  className="relative mt-16 w-[616px] aspect-square"
  onMouseEnter={() => setHovered(true)}
  onMouseLeave={() => setHovered(false)}
>
  {/* HAPPY */}
  <img
    src={happy}
    alt="happy"
    className={`absolute inset-0 w-full h-full object-contain transition-opacity duration-500 scale-[0.70] ${
      hovered ? "opacity-0" : "opacity-100 "
    }`}
  />

  {/* ANGRY */}
  <img
    src={angry}
    alt="angry"
    className={`absolute top-0 left-1/2 -translate-x-[210px] -translate-y-[-0px] w-616 scale-1.15 h-full object-contain transition-opacity duration-500  ${
      hovered ? "opacity-100" : "opacity-0"
    }`}
  />
</div>
      </div>
    </section>
  );
}