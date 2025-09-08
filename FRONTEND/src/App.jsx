import { Button } from "flowbite-react";
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";

export default function App() {
  useEffect(() => {
    AOS.init();
  }, []);
  return (
    <div className="mx-auto mt-10 w-1/2">
      <Button color={"default"} data-aos="flip-up" data-aos-duration="3000">Hello word </Button>
      <Button color="blue">Hello word </Button>
      <h1 data-aos="fade-right" data-aos-duration="3000" data-aos-delay="100" className="text-3xl text-blue-700 animate-spin transform">Hello word </h1>
      <h1 data-aos="fade-left" data-aos-duration="2000" data-aos-delay="200">Hello word </h1>
      <h1 data-aos="fade-up" data-aos-duration="1000" data-aos-delay="300">Hello word </h1>
    </div>
  )
}