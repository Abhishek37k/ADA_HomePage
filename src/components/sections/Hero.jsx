import Container from "../common/Container";
import Button from "../common/Button";

const Hero = () => {
  return (
    <div className="relative h-[80vh] font-serif text-white overflow-hidden">

      <img
        src="/images/hero.png"
        className="absolute top-0 left-0 w-[120%] h-full object-cover"
        style={{ objectPosition: "80% 20%" }}
        alt="hero"
      />

      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/50 via-30% to-transparent" />

      <Container>
        <div className="relative z-10 flex items-start pt-20 md:pt-32 h-full px-4 md:px-0">

          <div className="max-w-[520px] w-full">

            <h1 className="font-serif text-3xl md:text-5xl lg:text-6xl leading-[1.1] tracking-wide">
              NEED A MENTAL <br />
              HEALTH PROVIDER?
            </h1>

            <p className="mt-6 text-lg">No Look Further</p>

            <p className="mt-2 text-gray-300 text-sm md:text-base leading-relaxed">
              Our goal is to provide a safe, comfortable, and warm environment
              so that you can openly discuss your mental health needs.
            </p>

            <div className="mt-8">
              <Button>Learn More →</Button>
            </div>

          </div>

        </div>
      </Container>
    </div>
  );
};

export default Hero;