"use client";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

type Product = {
    id: string | number;
    name: string;
    price: number | string;
    image?: string;
  };

  type ProductCarouselProps = {
    products: Product[];
  };

export default function ProductCarousel({ products }: ProductCarouselProps) {
  if (!products || products.length === 0) return null;

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <h2 className="text-2xl md:text-3xl font-bold mb-6">Related Products</h2>

      <Swiper
        modules={[Navigation, Pagination]}
        spaceBetween={20}
        slidesPerView={2}
        navigation
        pagination={{ clickable: true }}
        breakpoints={{
          640: { slidesPerView: 2 },
          768: { slidesPerView: 3 },
          1024: { slidesPerView: 4 },
        }}
      >
        {products.map((product) => (
          <SwiperSlide key={product.id}>
            <div className="bg-[#f8f4ef] p-4 flex flex-col items-center text-center rounded-lg">
              {product.image ? (
                <Image
                  src={product.image}
                  alt={product.name}
                  width={128}
                  height={128}
                  className="object-contain mb-4"
                />
              ) : (
                <div className="w-32 h-32 bg-gray-200 mb-4" />
              )}
              <h3 className="text-lg font-medium">{product.name}</h3>
              <p className="text-gray-500">{product.price} DKK</p>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}