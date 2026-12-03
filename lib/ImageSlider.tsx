"use client";

import { useEffect, useState } from "react";
import Image, { StaticImageData } from "next/image";

type SliderProps = {
  interval?: number;
  className?: string;
  photos: string[];
};

export default function ImageSlider({
  interval = 4000,
  className = "",
  photos,
}: SliderProps) {
  const [images, setImages] = useState<(StaticImageData | string)[]>([
   
  ]);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    setImages(photos);
  }, []);

  useEffect(() => {
    if (images.length === 0) return;
    const slideInterval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, interval);

    return () => clearInterval(slideInterval);
  }, [images.length, interval]);

  return (
    <div
      className={`relative w-full h-full  overflow-hidden rounded-xl ${className} z-30`}
    >
      {images.map((src, index) => (
        <div
          key={index}
          className={`absolute top-0 left-0 w-full h-full transition-opacity duration-1000 ${
            index === currentIndex ? "opacity-100 z-10 " : "opacity-0 z-0"
          }`}
        >
          <Image
            src={src}
            alt={`Banginic ${index + 1}`}
            fill
            className=" rounded-xl  "
            priority={index === 0}
          />
        </div>
      ))}
    </div>
  );
}
