import React from "react";
import Image from "next/image";
import { Marquee } from "@/components/magicui/marquee";

const FIRST_ROW = [
  { src: "/python.png", label: "Python" },
  { src: "/nodejs.png", label: "Node.js" },
  { src: "/js.png", label: "JavaScript" },
  { src: "/java.png", label: "Java" },
  { src: "/tailwind.png", label: "Tailwind" },
  { src: "/R.png", label: "R" },
];

const SECOND_ROW = [
  { src: "/typescript.png", label: "TypeScript" },
  { src: "/react.png", label: "React" },
  { src: "/html.png", label: "HTML" },
  { src: "/css.png", label: "CSS" },
  { src: "/c++.png", label: "C++" },
  { src: "/Julia.png", label: "Julia" },
  { src: "/langchain.png", label: "LangChain" },
];

const MarqueeSec = () => {
  return (
    <section
      aria-labelledby="technologies-heading"
      className="bg-black py-16 md:py-20"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="mb-10 flex justify-center md:mb-12">
          <h2
            id="technologies-heading"
            className="relative inline-block pb-3 text-3xl font-bold text-white sm:text-4xl"
          >
            What I Work With
            <span
              aria-hidden="true"
              className="absolute bottom-0 left-0 h-1 w-full bg-white"
            />
          </h2>
        </div>

        <div className="mb-8">
          <Marquee pauseOnHover repeat={2}>
            <div className="flex items-center space-x-10 pr-8 sm:space-x-12 sm:pr-10">
              {FIRST_ROW.map((item) => (
                <IconWithText
                  key={item.label}
                  src={item.src}
                  label={item.label}
                />
              ))}
            </div>
          </Marquee>
        </div>

        <div>
          <Marquee pauseOnHover reverse repeat={2}>
            <div className="flex items-center space-x-10 pr-8 sm:space-x-12 sm:pr-10">
              {SECOND_ROW.map((item) => (
                <IconWithText
                  key={item.label}
                  src={item.src}
                  label={item.label}
                />
              ))}
            </div>
          </Marquee>
        </div>
      </div>
    </section>
  );
};

interface IconWithTextProps {
  src: string;
  label: string;
}

const IconWithText: React.FC<IconWithTextProps> = ({ src, label }) => (
  <div className="flex items-center space-x-3 sm:space-x-4">
    <Image
      src={src}
      alt=""
      width={56}
      height={56}
      aria-hidden="true"
      className="h-12 w-12 object-contain sm:h-14 sm:w-14"
    />
    <span className="text-base font-medium text-white sm:text-lg">{label}</span>
  </div>
);

export default MarqueeSec;
