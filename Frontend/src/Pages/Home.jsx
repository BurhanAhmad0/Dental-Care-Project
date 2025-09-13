import React, { useState, useEffect } from "react";
import {
  MdMedicalServices,
  MdHealthAndSafety,
  MdCleaningServices,
  MdBrush,
} from "react-icons/md";
import {
  FaPhoneAlt,
  FaLinkedin,
  FaRegArrowAltCircleRight,
} from "react-icons/fa";
import { TbDental } from "react-icons/tb";
import { motion, AnimatePresence } from "motion/react";
import { CiSearch } from "react-icons/ci";
import { FaGraduationCap } from "react-icons/fa6";
import { GiHealthNormal } from "react-icons/gi";
import { TbClock24 } from "react-icons/tb";
import { FaUserNurse } from "react-icons/fa";

import HeroImg1 from "../assets/heroImg1.webp";
import HeroImg2 from "../assets/heroImg2.webp";
import HeroImg3 from "../assets/heroImg3.webp";
import ServiceImg1 from "../assets/serviceImg1.webp";
import ServiceImg2 from "../assets/serviceImg2.webp";
import ServiceImg3 from "../assets/serviceImg3.webp";
import ServiceImg4 from "../assets/serviceImg4.webp";
import ReviewImg1 from "../assets/reviewImg1.webp";
import ReviewImg2 from "../assets/reviewImg2.webp";
import ReviewImg3 from "../assets/reviewImg3.webp";
import DentistImg1 from "../assets/dentistImg1.webp";
import DentistImg2 from "../assets/dentistImg2.webp";
import DentistImg3 from "../assets/dentistImg3.webp";
import AboutImg1 from "../assets/aboutImg1.webp";
import AboutImg2 from "../assets/aboutImg2.webp";
import AboutImg3 from "../assets/aboutImg3.webp";
import AboutImg4 from "../assets/aboutImg4.webp";

import ServiceCard from "../Components/ServiceCard.jsx";
import ReviewCard from "../Components/ReviewCard.jsx";
import DentistCard from "../Components/DentistCard.jsx";

const Home = () => {
  const services = [
    {
      id: 1,
      title: "General Dentistry",
      description:
        "Comprehensive dental care including routine checkups, cleanings, and preventive treatments for all ages.",
      image: ServiceImg1,
      icon: <MdHealthAndSafety className="text-white w-6 h-6" />,
    },
    {
      id: 2,
      title: "Cosmetic Dentistry",
      description:
        "Enhance your smile with teeth whitening, veneers, bonding, and other aesthetic dental treatments.",
      image: ServiceImg2,
      icon: <MdBrush className="text-white w-6 h-6" />,
    },
    {
      id: 3,
      title: "Orthodontics",
      description:
        "Straighten teeth and correct bite issues with braces or clear aligners like Invisalign.",
      image: ServiceImg3,
      icon: <MdMedicalServices className="text-white w-6 h-6" />,
    },
    {
      id: 4,
      title: "Oral Surgery",
      description:
        "Expert surgical care including wisdom tooth removal, dental implants, and other oral procedures.",
      image: ServiceImg4,
      icon: <MdCleaningServices className="text-white w-6 h-6" />,
    },
  ];

  const reviews = [
    {
      id: 1,
      text: "The doctors and staff were incredibly caring. They explained everything and made me feel at ease.",
      name: "Emily Carter",
      role: "Patient",
      rating: 2,
      image: ReviewImg1,
    },
    {
      id: 2,
      text: "Very professional team and a clean clinic. My appointment was on time and smooth.",
      name: "James Wilson",
      role: "Patient",
      rating: 4,
      image: ReviewImg2,
    },
    {
      id: 3,
      text: "Excellent care and attention. Highly recommend this clinic to anyone looking for quality service.",
      name: "Sophia Martinez",
      role: "Patient",
      rating: 5,
      image: ReviewImg3,
    },
  ];

  const dentists = [
    {
      id: 1,
      name: "Emily Carter",
      role: "Dentist",
      image: DentistImg1,
    },
    {
      id: 2,
      name: "Waris Nihari",
      role: "Dentist",
      image: DentistImg2,
    },
    {
      id: 3,
      name: "Khurshid Shah",
      role: "Dentist",
      image: DentistImg3,
    },
  ];

  const slides = [
    {
      title: "You Never Get A Second Chance",
      description: "We provide the best solutions to grow your business.",
      buttonText: "Book Now",
      buttonLink: "#get-started",
      image: HeroImg1,
      bgColor: "bg-green-500",
    },
    {
      title: "Brightening Smiles Through Better Dentistry",
      description: "",
      buttonText: "Enquiry Now",
      buttonLink: "#learn-more",
      image: HeroImg2,
      bgColor: "bg-blue-500",
    },
    {
      title: "Top Dental Clinic in Lahore with 50+ Years Experience",
      description: "",
      buttonText: "Call Now",
      buttonLink: "#contact",
      image: HeroImg3,
      bgColor: "bg-red-500",
    },
  ];

  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 1000 * 10);

    return () => clearInterval(interval);
  }, [slides.length]);

  // Animation variants
  const contentVariants = {
    enter: { opacity: 0, x: 50 },
    center: { opacity: 1, x: 0, transition: { duration: 0.6 } },
    exit: { opacity: 0, x: -50, transition: { duration: 0.6 } },
  };

  const imageVariants = {
    enter: { opacity: 0, scale: 1.05 },
    center: { opacity: 1, scale: 1, transition: { duration: 0.8 } },
    exit: { opacity: 0, scale: 1.05, transition: { duration: 0.8 } },
  };

  return (
    <div>
      <section
        className={`heroSection relative px-20 py-40 sm:py-50 mlg:py-60 overflow-hidden object-cover`}
      >
        {/* Content */}
        <div className="flex flex-col gap-5 pr-0 sm:pr-32 mlg:pr-96">
          <AnimatePresence mode="wait">
            <motion.div
              key={slides[currentSlide].title} // important for re-triggering animation
              variants={contentVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="flex flex-col gap-5"
            >
              <h1 className="text-5xl font-semibold leading-15">
                {slides[currentSlide].title}
              </h1>
              <button className="w-36 py-3 cursor-pointer font-medium bg-blue-700 rounded-md text-white hover:bg-blue-700/75 transition-all duration-300">
                {slides[currentSlide].buttonText}
              </button>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Background Image */}
        <div className="bgImage w-full h-full absolute top-0 left-0 -z-20">
          <AnimatePresence mode="wait">
            <motion.img
              key={slides[currentSlide].image} // key ensures re-render
              loading="lazy"
              src={slides[currentSlide].image}
              alt="Hero Image"
              className="w-full h-full object-cover"
              variants={imageVariants}
              initial="enter"
              animate="center"
              exit="exit"
            />
          </AnimatePresence>
        </div>

        {/* Overlay */}
        <div className="overlay w-full h-full bg-blue-500/15 absolute top-0 left-0 -z-10"></div>
      </section>

      <section className="sliderAnimation py-3 bg-blue-700 flex items-center overflow-hidden grayscale-35">
        <motion.div
          className="flex items-center gap-10"
          animate={{ x: ["0%", "-75%"] }}
          transition={{
            repeat: Infinity,
            duration: 50, // adjust speed
            ease: "linear",
          }}
        >
          {/* Duplicate items for seamless loop */}
          {[...services, ...services, ...services, ...services].map(
            (service) => (
              <div
                key={service.id}
                className="flex items-center gap-5 min-w-max px-5"
              >
                <TbDental size={50} color="white" />
                <h3 className="font-semibold text-3xl text-white">
                  {service.title}
                </h3>
              </div>
            )
          )}
        </motion.div>
      </section>

      <section className="aboutSection py-20 px-10 lg:px-20 flex flex-col items-center">
        <h2 className="text-4xl leading-14 font-semibold">Search Services</h2>
        <div className="searchBox relative w-xl mt-5 flex items-center gap-3">
          <div className="searchIcon absolute top-0 left-0 h-full w-12 flex items-center justify-center">
            <CiSearch size={25} />
          </div>
          <input
            className="w-full outline-none py-3 pl-14 bg-gray-500/10 rounded-md"
            type="search"
            name="search"
            id="search"
            placeholder="Search for over 50+ services"
          />

          <button className="search w-40 py-2.5 bg-blue-700 hover:bg-blue-700/75 cursor-pointer font-medium text-lg text-white rounded-md transition-all duration-300">
            Search
          </button>
        </div>

        <div className="aboutInfo w-full mt-14 flex flex-col mlg:flex-row gap-7">
          <div className="left w-full mlg:w-1/2 flex items-center justify-center">
            <div className="dottedOutline border-2 border-dashed border-blue-700 rounded-[25%] p-2">
              <div className="imageCarousal w-96 h-96 rounded-[25%] overflow-hidden grid grid-cols-2 grid-rows-2">
                <div className="img1 rounded-br-[50%] overflow-hidden object-cover">
                  <img loading="lazy" src={AboutImg1} alt="About Image" />
                </div>
                <div className="img2 rounded-bl-[50%] overflow-hidden object-cover">
                  <img loading="lazy" src={AboutImg2} alt="About Image" />
                </div>
                <div className="img3 rounded-tr-[50%] overflow-hidden object-cover">
                  <img loading="lazy" src={AboutImg3} alt="About Image" />
                </div>
                <div className="img4 rounded-tl-[50%] overflow-hidden object-cover">
                  <img loading="lazy" src={AboutImg4} alt="About Image" />
                </div>
              </div>
            </div>
          </div>

          <div className="right w-full mlg:w-1/2 h-full">
            <h2 className="text-2xl font-semibold">
              <span className="text-blue-700">Benefits</span> From Our Online
              <br />
              Dental Care
            </h2>

            <div className="infoList mt-5 space-y-3.5">
              <div className="info1 flex gap-5">
                <div className="icon bg-blue-700 h-fit p-3 rounded-full">
                  <FaGraduationCap size={30} color="white" />
                </div>
                <div className="text">
                  <h3 className="font-medium text-lg">Online Degrees</h3>
                  <p className="text-sm text-gray-500">
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    Recusandae, ab!
                  </p>
                </div>
              </div>

              <div className="info2 flex gap-5">
                <div className="icon bg-blue-700 h-fit p-3 rounded-full">
                  <GiHealthNormal size={30} color="white" />
                </div>
                <div className="text">
                  <h3 className="font-medium text-lg">Quality Checkup</h3>
                  <p className="text-sm text-gray-500">
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    Recusandae, ab!
                  </p>
                </div>
              </div>

              <div className="info3 flex gap-5">
                <div className="icon bg-blue-700 h-fit p-3 rounded-full">
                  <TbClock24 size={30} color="white" />
                </div>
                <div className="text">
                  <h3 className="font-medium text-lg">24/7 Service</h3>
                  <p className="text-sm text-gray-500">
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    Recusandae, ab!
                  </p>
                </div>
              </div>

              <div className="info4 flex gap-5">
                <div className="icon bg-blue-700 h-fit p-3 rounded-full">
                  <FaUserNurse size={30} color="white" />
                </div>
                <div className="text">
                  <h3 className="font-medium text-lg">Friendly Staff</h3>
                  <p className="text-sm text-gray-500">
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    Recusandae, ab!
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="servicesSection text-center py-20 bg-blue-100">
        <p className="border border-black/50 inline px-4 py-1 rounded-full font-medium text-xs">
          Our Services
        </p>
        <h2 className="text-3xl lg:text-4xl font-semibold mt-5">
          Our Dental Solutions
        </h2>
        <p className="mt-3 text-black/75 text-sm px-12">
          We deliver tailored marketing solutions designed to scale your brand
          and drive measurable <br /> results from brand building to data-led
          campaigns.
        </p>

        <div className="serviceCards mt-8 grid grid-cols-1 xxs:grid-cols-2 mlg:grid-cols-4 gap-3 px-10 lg:px-20">
          {services.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </section>

      <section className="teamSection py-20 px-10 lg:px-20 flex flex-col items-center bg-gradient-to-b from-white to-gray-200">
        <p className="border border-black/50 inline px-4 py-1 rounded-full font-medium text-xs">
          Our Team
        </p>

        <h2 className="text-5xl leading-14 font-semibold mt-5 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 via-blue-700 to-gray-900">
          Meet Our Dentists
        </h2>
        <p className="text-sm text-gray-500 text-center mt-2">
          Our team seamlessly blends strategy, design, expertise, and passion{" "}
          <br /> to create powerful, lasting impact.
        </p>

        <div className="dentistCards mt-10 w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 justify-items-center">
          {dentists.map((dentist, index) => (
            <div
              key={dentist.id}
              className={`
        ${index === 2 ? "sm:col-span-2 lg:col-span-1" : ""}
      `}
            >
              <DentistCard dentist={dentist} />
            </div>
          ))}
        </div>

        <button className="bg-blue-700 hover:bg-blue-700/75 rounded-full py-3 w-36 font-medium text-white mt-10 flex items-center justify-center gap-2 cursor-pointer translate-all duration-300">
          View all <FaRegArrowAltCircleRight size={15} />
        </button>
      </section>

      <section className="testimonialsSection md:px-10 lg:px-20 py-20 flex flex-col items-center justify-center gap-5">
        <p className="border border-black/50 inline px-4 py-1 rounded-full font-medium text-xs">
          Testimonials
        </p>
        <h2 className="text-5xl font-semibold text-center leading-14">
          Showcasing Dental Care's{" "}
          <span className="text-gray-500">
            impact on <br /> smile,
          </span>{" "}
          facial beauty
        </h2>

        <div className="reviewCards w-full mt-7 flex justify-center gap-6 overflow-hidden h-[500px]">
          {/* Card 1 - slightly lower */}
          {reviews.map((review, index) => (
            <div
              key={index}
              className={`${index % 2 === 0 ? "self-start" : "self-end"}`}
            >
              <ReviewCard index={index} review={review} />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
