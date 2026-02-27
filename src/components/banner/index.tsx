import * as React from 'react';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui';
import img1 from './image/1.webp';
import img2 from './image/2.png';
import img3 from './image/3.jpg';
import img4 from './image/4.webp';
import Image from 'next/image';

const bannerImages = [
  {
    src: img1,
    alt: 'Modern Technology Banner',
    title: 'Latest Electronics',
    subtitle: 'Discover cutting-edge gadgets',
  },
  {
    src: img2,
    alt: 'Fashion Collection Banner',
    title: 'Fashion Forward',
    subtitle: 'Style that speaks to you',
  },
  {
    src: img3,
    alt: 'Home & Living Banner',
    title: 'Smart Living',
    subtitle: 'Transform your space',
  },
  {
    src: img4,
    alt: 'Accessories Banner',
    title: 'Premium Accessories',
    subtitle: 'Elevate your experience',
  },
];

export function Banner() {
  return (
    <div className="relative w-full overflow-hidden rounded-xl shadow-2xl">
      <Carousel autoplay className="w-full">
        <CarouselContent>
          {bannerImages.map((banner, index) => (
            <CarouselItem key={index}>
              <div className="relative h-[300px] sm:h-[400px] md:h-[500px] lg:h-[600px] group overflow-hidden">
                <Image
                  src={banner.src}
                  fill
                  className="object-cover transition-all duration-700 group-hover:scale-105"
                  alt={banner.alt}
                  priority={index === 0}
                />
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-transparent" />

                {/* Content overlay */}
                <div className="absolute inset-0 flex items-center justify-start p-6 sm:p-8 md:p-12 lg:p-16">
                  <div className="max-w-xl text-white space-y-4 animate-in slide-in-from-left-4 duration-700">
                    <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight">
                      {banner.title}
                    </h2>
                    <p className="text-sm sm:text-base md:text-lg text-white/90 max-w-md">
                      {banner.subtitle}
                    </p>
                    <button className="inline-flex items-center px-6 py-3 bg-primary hover:bg-primary/90 text-primary-foreground font-medium rounded-lg transition-all duration-200 hover:shadow-lg hover:scale-105">
                      Shop Now
                    </button>
                  </div>
                </div>

                {/* Decorative elements */}
                <div className="absolute bottom-4 right-4 w-12 h-12 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <svg
                    className="w-6 h-6 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13 7l5 5m0 0l-5 5m5-5H6"
                    />
                  </svg>
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>

        {/* Custom styled navigation buttons */}
        <CarouselPrevious className="left-4 h-10 w-10 bg-white/20 hover:bg-white/30 backdrop-blur-sm border-white/20 text-white hover:text-white transition-all duration-200 shadow-lg" />
        <CarouselNext className="right-4 h-10 w-10 bg-white/20 hover:bg-white/30 backdrop-blur-sm border-white/20 text-white hover:text-white transition-all duration-200 shadow-lg" />

        {/* Dots indicator */}
        <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-2">
          {bannerImages.map((_, index) => (
            <button
              key={index}
              className="w-3 h-3 rounded-full bg-white/40 hover:bg-white/70 transition-colors duration-200"
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </Carousel>
    </div>
  );
}
