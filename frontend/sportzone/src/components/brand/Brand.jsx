import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import "./Brand.css";

const Brand = () => {
  const brands = [
    { src: "/images/banner3.jpg", name: "Nike" },
    { src: "/images/banner4.jpg", name: "Adidas" },
    { src: "/images/banner5.jpg", name: "Puma" },
    { src: "/images/banner6.jpg", name: "Le Coq Sportif" },
    { src: "/images/banner7.jpg", name: "Brand Name" },
    { src: "/images/banner8.jpg", name: "Lacoste" },
  ];

  return (
    <div className="brand-section">
      <h2 className="brand-title">Our Partners</h2>
      <Swiper
        modules={[Autoplay]}
        spaceBetween={40}
        slidesPerView={5}
        autoplay={{ delay: 1500, disableOnInteraction: false }}
        loop={true}
        breakpoints={{
          320: { slidesPerView: 2 },
          640: { slidesPerView: 3 },
          1024: { slidesPerView: 5 },
        }}
      >
        {brands.map((brand, index) => (
          <SwiperSlide key={index}>
            <div className="brand-item">
              <img src={brand.src} alt={brand.name} />
              <p>{brand.name}</p>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default Brand;
