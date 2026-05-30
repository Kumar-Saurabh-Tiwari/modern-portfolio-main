import {
  RxCrop,
  RxPencil2,
  RxDesktop,
  RxReader,
  RxRocket,
  RxArrowTopRight,
} from "react-icons/rx";
import { FreeMode, Pagination } from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/pagination";

const serviceData = [
  {
    Icon: RxDesktop,
    title: "Full Stack Development",
    description: "End-to-end web application development using MERN stack, Next.js, and modern frameworks with responsive design.",
  },
  {
    Icon: RxRocket,
    title: "Web Application Architecture",
    description: "Scalable, maintainable system design and architecture for production-ready applications handling high traffic.",
  },
  {
    Icon: RxDesktop,
    title: "Performance Optimization",
    description: "Application performance tuning, code optimization, and deployment strategies for maximum efficiency.",
  },
  {
    Icon: RxReader,
    title: "Cloud & DevOps",
    description: "AWS, GCP, Docker, Kubernetes deployment and infrastructure management for seamless scaling.",
  },
  {
    Icon: RxRocket,
    title: "API Development",
    description: "RESTful and GraphQL API design and implementation with authentication, authorization, and best practices.",
  },
  {
    Icon: RxPencil2,
    title: "Database Design",
    description: "SQL & NoSQL database design, optimization, and migration with MongoDB, PostgreSQL, and modern ORMs.",
  },
];

const ServiceSlider = () => {
  return (
    <Swiper
      breakpoints={{
        320: {
          slidesPerView: 1,
          spaceBetween: 15,
        },
        640: {
          slidesPerView: 3,
          spaceBetween: 15,
        },
      }}
      pagination={{
        clickable: true,
      }}
      modules={[FreeMode, Pagination]}
      freeMode
      className="h-[240px] sm:h-[340px]"
    >
      {serviceData.map((item, i) => (
        <SwiperSlide key={i}>
          <div className="bg-[rgba(65,47,123,0.15)] h-max rounded-lg px-6 py-8 flex sm:flex-col gap-x-6 sm:gap-x-0 group cursor-pointer hover:bg-[rgba(89,65,169,0.15)] transition-all duration-300">
            {/* icon */}
            <div className="text-4xl text-accent mb-4">
              <item.Icon aria-hidden />
            </div>

            {/* title & description */}
            <div className="mb-8">
              <div className="mb-2 text-lg">{item.title}</div>
              <p className="max-w-[350px] leading-normal">{item.description}</p>
            </div>

            {/* arrow */}
            <div className="text-3xl">
              <RxArrowTopRight
                className="group-hover:rotate-45 group-hover:text-accent transition-all duration-300"
                aria-hidden
              />
            </div>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
};

export default ServiceSlider;
