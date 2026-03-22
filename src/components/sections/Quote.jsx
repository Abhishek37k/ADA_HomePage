import { FaQuoteLeft } from "react-icons/fa";

const Quote = () => {
  return (
    <section className="bg-[#FAF4E6]">

      <div
        className="
          w-full
          bg-no-repeat
          bg-cover
          bg-center
          text-center
          text-white

          h-[220px] sm:h-[260px] md:h-[280px]

          flex flex-col justify-center items-center px-4
        "
        style={{
          backgroundImage: "url('/images/curve.png')",
        }}
      >

        <FaQuoteLeft className="text-[#C18C2C] text-3xl md:text-5xl mb-3 md:mb-5" />

        <p
          className="
            font-heading
            text-lg sm:text-2xl md:text-2xl lg:text-3xl
            leading-snug font-serif
            md:whitespace-nowrap
          "
        >
          “We help people living with and experiencing difficult times”
        </p>

      </div>

    </section>
  );
};

export default Quote;