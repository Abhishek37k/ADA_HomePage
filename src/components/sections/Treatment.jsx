import Container from "../common/Container";
import { useRef, useState } from "react";

const testimonials = [
  {
    text: "ADA took a lot of the anxiety and stress out of the equation. I was able to easily sort the directory, and the provider profiles were so helpful in giving me a sense of their energy and approach",
    name: "Carl Rowan",
    company: "Aglets Inc",
  },
  {
    text: "ADA took a lot of the anxiety and stress out of the equation. I was able to easily sort the directory, and the provider profiles were so helpful in giving me a sense of their energy and approach",
    name: "Carl Rowan",
    company: "Aglets Inc",
  },
  {
    text: "ADA took a lot of the anxiety and stress out of the equation. I was able to easily sort the directory, and the provider profiles were so helpful in giving me a sense of their energy and approach",
    name: "Carl Rowan",
    company: "Aglets Inc",
  },
  {
    text: "ADA took a lot of the anxiety and stress out of the equation. I was able to easily sort the directory, and the provider profiles were so helpful in giving me a sense of their energy and approach",
    name: "Carl Rowan",
    company: "Aglets Inc",
  },
    {
    text: "ADA took a lot of the anxiety and stress out of the equation. I was able to easily sort the directory, and the provider profiles were so helpful in giving me a sense of their energy and approach",
    name: "Carl Rowan",
    company: "Aglets Inc",
  },

    {
    text: "ADA took a lot of the anxiety and stress out of the equation. I was able to easily sort the directory, and the provider profiles were so helpful in giving me a sense of their energy and approach",
    name: "Carl Rowan",
    company: "Aglets Inc",
  },
    {
    text: "ADA took a lot of the anxiety and stress out of the equation. I was able to easily sort the directory, and the provider profiles were so helpful in giving me a sense of their energy and approach",
    name: "Carl Rowan",
    company: "Aglets Inc",
  }

];

const Treatment = () => {
  const scrollRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const handleScroll = () => {
    const scrollLeft = scrollRef.current.scrollLeft;
    const cardWidth = scrollRef.current.offsetWidth;
    const index = Math.round(scrollLeft / cardWidth);
    setActiveIndex(index);
  };

  const scrollToIndex = (i) => {
    scrollRef.current.scrollTo({
      left: i * scrollRef.current.offsetWidth,
      behavior: "smooth",
    });
  };

  return (
    <div className="bg-[#E9E0D0] py-16 md:py-24">

      <Container>
        <h2 className="text-3xl md:text-5xl font-serif text-center mb-12">
          What Our Patients Are saying
        </h2>
      </Container>

      <div
        ref={scrollRef}
        onScroll={handleScroll}
        className="w-full overflow-x-auto scrollbar-hide"
      >
        <div className="flex gap-6 px-4">

          {testimonials.map((item, index) => (
            <div
              key={index}
              className="min-w-[85%] sm:min-w-[60%] md:min-w-[40%] lg:min-w-[28%] bg-[#E3D8C4] rounded-3xl overflow-hidden flex flex-col justify-between"
            >
              
              <div className="p-8">
                <div className="text-5xl mb-4">“</div>

                <p className="text-gray-800 leading-relaxed text-sm md:text-base">
                  {item.text}
                </p>
              </div>

              <div className="bg-[#C18C2C] px-6 py-4 flex items-center gap-4">
                <img
                  src="/images/patient.png"
                  alt="patient"
                  className="w-12 h-12 rounded-full object-cover"
                />

                <div>
                  <h4 className="text-white font-semibold">
                    {item.name}
                  </h4>
                  <p className="text-white/80 text-sm">
                    {item.company}
                  </p>
                </div>
              </div>

            </div>
          ))}

        </div>
      </div>

      <div className="flex justify-center gap-2 mt-8">
        {testimonials.map((_, i) => (
          <div
            key={i}
            onClick={() => scrollToIndex(i)}
            className={`w-3 h-3 cursor-pointer transition ${
              activeIndex === i
                ? "bg-[#C18C2C] scale-110"
                : "border border-[#C18C2C]"
            }`}
            style={{
              clipPath:
                "polygon(25% 5%, 75% 5%, 100% 50%, 75% 95%, 25% 95%, 0% 50%)",
            }}
          ></div>
        ))}
      </div>

    </div>
  );
};

export default Treatment;