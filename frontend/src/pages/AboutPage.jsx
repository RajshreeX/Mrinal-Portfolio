import { useState } from "react";

export default function AboutPage() {
  const [tldr, setTldr] = useState(true);

  const faded =
    "line-through text-[#3a3a3a] decoration-[#3a3a3a]";

  const visible = "text-white";

  return (
    <section className="min-h-screen w-full bg-[#0f0f10] flex">
  <div className="w-full max-w-[1380px] mx-auto min-h-screen border-x border-[#5c5c5c] flex flex-col">
        {/* Navbar line */}
        <div className="h-20 border-b border-[#5c5c5c] shrink-0" />

        <div className="px-24 pt-24">
          {/* Heading + Toggle */}
          <div className="flex justify-between items-start">
            <h1 className="text-[72px] text-white font-medium">
              Who is Mrinal?
            </h1>

            <div className="flex flex-col items-end gap-4">
              <p className="text-[#6f6f6f] text-[18px]">
                Too lazy to read all?
              </p>

              <button
                onClick={() => setTldr(!tldr)}
                className={`w-[160px] h-[64px] rounded-full border border-[#4e4e4e] relative transition-all duration-500 ${
                  tldr
                    ? "bg-[#ff8c3a]"
                    : "bg-[#1c1c1c]"
                }`}
              >
                <div
                  className={`absolute top-1/2 -translate-y-1/2 w-[78px] h-[54px] rounded-full bg-[#121212] transition-all duration-500 flex items-center justify-center text-[#8e8e8e] text-[22px] tracking-[0.15em] ${
                    tldr ? "right-1" : "left-1"
                  }`}
                >
                  TLDR
                </div>
              </button>
            </div>
          </div>

          {/* Paragraph */}
          <div className="mt-24 text-[18px] leading-[1.9] max-w-[1120px] font-light">
            <p>
              <span className={tldr ? visible : visible}>
                Ranchi kid,
              </span>{" "}
              <span className={tldr ? faded : visible}>
                design and playing badminton
              </span>{" "}
              <span className={tldr ? visible : visible}>
                in Gurgaon.
              </span>{" "}
              <span className={tldr ? faded : visible}>
                Mechanical engineer by education.
              </span>{" "}
              <span className={tldr ? visible : visible}>
                Product designer
              </span>{" "}
              <span className={tldr ? faded : visible}>
                by a series of increasingly questionable decisions that worked out surprisingly well. I've 
              </span>{" "}
              <span className={tldr ? visible : visible}>
                 built products from 0 to 1,
              </span>{" "}
              <span className={tldr ? faded : visible}>
                scaled them from 1 to 10, and grown them from 10 to 100. I'm unusually 
              </span>{" "}
              <span className={tldr ? visible : visible}>
                comfortable with data
              </span>{" "}
              <span className={tldr ? faded : visible}>
                for a designer—blame the engineering degree.
              </span>
            </p>

            <br />

            <p>
              <span className={tldr ? faded : visible}>
                I believe 
              </span>{" "}
              <span className={tldr ? visible : visible}>
                design without outcomes is just decoration 
              </span>{" "}
              <span className={tldr ? faded : visible}>
                with better fonts. Every 
              </span>{" "}
              <span className={tldr ? visible : visible}>
                decision i make traces back to something measurable 
              </span>{" "}
              <span className={tldr ? faded : visible}>
                — a metric, a behaviour, a number that went in the right direction. If I can't explain why a decision was made, it probably shouldn't have been. 
              </span>{" "}
              <span className={tldr ? visible : visible}>
                  I 
              </span>{" "}
              <span className={tldr ? faded : visible}>
                also 
              </span>{" "}
              <span className={tldr ? visible : visible}>
                believe that, if "without writing a line of code" were deleted 
              </span>{" "}
              <span className={tldr ? faded : visible}>
                from every AI company's marketing copy, at least 
              </span>{" "}
              <span className={tldr ? visible : visible}>
                half of AI companies would have nothing left to say.  
              </span>{" "}
              <span className={tldr ? faded : visible}>
                Just a thought.
              </span>
            </p>

            <br />

            <p>      
              <span className={tldr ? faded : visible}>
                I play 
              </span>{" "}
              <span className={tldr ? visible : visible}>
                badminton,   
              </span>{" "}
              <span className={tldr ? faded : visible}>
                watch an irresponsible amount of 
              </span>{" "}
              <span className={tldr ? visible : visible}>
                movies,  
              </span>{" "}
              <span className={tldr ? faded : visible}>
                and 
              </span>{" "}
              <span className={tldr ? visible : visible}>
                make Vietnamese cold coffee   
              </span>{" "}
              <span className={tldr ? faded : visible}>
                manually—condensed milk, slow filteration, the whole ritual. It takes longer than it should. It always tastes better than it has any right yo. I have a consatant, restless urge to 
              </span>{" "}
              <span className={tldr ? visible : visible}>
                build things. 
              </span>{" "}
              <span className={tldr ? faded : visible}>
                Not just products. 
              </span>{" "}
              <span className={tldr ? visible : visible}>
                Food, jokes, comics, excuses.
              </span>{" "}
              <span className={tldr ? faded : visible}>
                Whatever needs making. The medium changes. The itch doesn't.
              </span>{" "}
              <span className={tldr ? visible : visible}>
                I value happiness and transparency 
              </span>{" "}
              <span className={tldr ? faded : visible}>
                — in the people I work with, in the culture I work within, and in the design I ship.
              </span>
            </p>

            
          </div>
        </div>
      </div>
    </section>
  );
}