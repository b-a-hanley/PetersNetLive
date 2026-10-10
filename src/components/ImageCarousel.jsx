import { useEffect, useRef, useState } from "react";

export default function ImageCarousel({
  imageArray,
  actionColour = "#38B6FF",
}) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const carouselRef = useRef(null);
  const slidesRef = useRef([]);

  const updateCarousel = () => {
    const carousel = carouselRef.current;
    const slide = slidesRef.current[0];

    if (!carousel || !slide) return;

    const width = slide.offsetWidth + 24;
    carousel.style.transform = `translateX(-${currentIndex * width}px)`;
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % imageArray.length);
  };

  const prevSlide = () => {
    setCurrentIndex(
      (prev) => (prev - 1 + imageArray.length) % imageArray.length
    );
  };

  useEffect(() => {
  if (imageArray.length <= 1) return;

  const interval = setInterval(() => {
    setCurrentIndex((prev) => (prev + 1) % imageArray.length);
  }, 5000);

  return () => clearInterval(interval);
}, [imageArray.length]);

  useEffect(() => {
    updateCarousel();
  }, [currentIndex]);

  useEffect(() => {
    updateCarousel();

    const handleResize = () => updateCarousel();
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className="justify-center bg-section-background rounded-xl sm:py-5 py-2 md:m-4 m-2">
      <div className="relative w-full md:px-24 px-4 mx-auto">
        <div className="overflow-hidden">
          <div
            ref={carouselRef}
            className="flex transition-transform duration-500 space-x-6"
          >
            {imageArray.map((image, i) => (
              <div
                key={i}
                ref={(el) => (slidesRef.current[i] = el)}
                className="flex-none w-full"
              >
                <div className="bg-div-background md:p-6 p-4 rounded-xl">
                  {image.title && (
                    <p className="text-2xl font-bold mb-4">
                      {image.title}
                    </p>
                  )}

                  <img
                    src={image.image}
                    alt={image.title || `Image ${i + 1}`}
                    className="w-full rounded-xl object-cover"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <button
          onClick={prevSlide}
          className="absolute left-0 md:left-4 top-1/2 -translate-y-1/2 z-10 py-3"
        >
          <svg className="md:w-15 w-8 md:h-15 h-8" viewBox="0 0 520 520" fill="none" xmlns="http://www.w3.org/2000/svg">
          <g filter="url(#filter0_d_1_12)">
          <path d="M260 2C398.071 2 510 113.929 510 252C510 390.071 398.071 502 260 502C121.929 502 10 390.071 10 252C10 113.929 121.929 2 260 2ZM260.5 40C143.139 40 48 135.139 48 252.5C48 369.861 143.139 465 260.5 465C377.861 465 473 369.861 473 252.5C473 135.139 377.861 40 260.5 40Z" fill={actionColour}/>
          <rect x="148" y="232" width="225" height="40" rx="20" fill={actionColour}/>
          <rect x="140" y="252.066" width="150" height="40" rx="20" transform="rotate(-45 140 252.066)" fill={actionColour}/>
          <rect width="150" height="40" rx="20" transform="matrix(0.707107 0.707107 0.707107 -0.707107 140 252.284)" fill={actionColour}/>
          </g>
          <defs>
          <filter id="filter0_d_1_12" x="0" y="0" className="md:w-15 w-8 md:h-15 h-8" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
          <feFlood flood-opacity="0" result="BackgroundImageFix"/>
          <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
          <feOffset dy="8"/>
          <feGaussianBlur stdDeviation="5"/>
          <feComposite in2="hardAlpha" operator="out"/>
          <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"/>
          <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_1_12"/>
          <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_1_12" result="shape"/>
          </filter>
          </defs>
          </svg>
        </button>

        <button
          onClick={nextSlide}
          className="absolute right-0 md:right-4 top-1/2 -translate-y-1/2 z-10 py-3"
        >
          <svg className="md:w-15 w-8 md:h-15 h-8" viewBox="0 0 520 520" fill="none" xmlns="http://www.w3.org/2000/svg">
          <g filter="url(#filter0_d_1_12)">
          <path d="M260 2C121.929 2 10 113.929 10 252C10 390.071 121.929 502 260 502C398.071 502 510 390.071 510 252C510 113.929 398.071 2 260 2ZM259.5 40C376.861 40 472 135.139 472 252.5C472 369.861 376.861 465 259.5 465C142.139 465 47 369.861 47 252.5C47 135.139 142.139 40 259.5 40Z" fill={actionColour}/>
          <rect width="225" height="40" rx="20" transform="matrix(-1 0 0 1 372 232)" fill={actionColour}/>
          <rect width="150" height="40" rx="20" transform="matrix(-0.707107 -0.707107 -0.707107 0.707107 380 252.066)" fill={actionColour}/>
          <rect x="380" y="252.284" width="150" height="40" rx="20" transform="rotate(135 380 252.284)" fill={actionColour}/>
          </g>
          <defs>
          <filter id="filter0_d_1_12" x="0" y="0" className="md:w-15 w-8 md:h-15 h-8" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
          <feFlood flood-opacity="0" result="BackgroundImageFix"/>
          <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
          <feOffset dy="8"/>
          <feGaussianBlur stdDeviation="5"/>
          <feComposite in2="hardAlpha" operator="out"/>
          <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"/>
          <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_1_12"/>
          <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_1_12" result="shape"/>
          </filter>
          </defs>
          </svg>
        </button>
      </div>
    </div>
  );
}