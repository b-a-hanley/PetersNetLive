import { useEffect, useRef, useState } from "react";

export default function Video({videoArray, actionColour="#38B6FF"}) {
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

  const loadVideo = (index, autoplay = true) => {
    const slide = slidesRef.current[index];
    if (!slide) return;

    const container = slide.querySelector(".yt-lite");
    if (!container) return;

    const id = container.dataset.id;

    const wrapper = document.createElement("div");
    wrapper.style.position = "relative";
    wrapper.style.paddingBottom = "56.25%";

    const iframe = document.createElement("iframe");
    iframe.src = `https://www.youtube-nocookie.com/embed/${id}?enablejsapi=1${autoplay ? "&autoplay=1" : ""}`;
    iframe.style.position = "absolute";
    iframe.style.width = "100%";
    iframe.style.height = "100%";
    iframe.allowFullscreen = true;

    wrapper.appendChild(iframe);
    container.replaceWith(wrapper);
  };

  const nextSlide = () => {
    const next = (currentIndex + 1) % videoArray.length;
    setCurrentIndex(next);
    setTimeout(() => loadVideo(next, true), 300);
  };

  const prevSlide = () => {
    const prev = (currentIndex - 1 + videoArray.length) % videoArray.length;
    setCurrentIndex(prev);
    setTimeout(() => loadVideo(prev, true), 300);
  };

  useEffect(() => {
    updateCarousel();
  }, [currentIndex]);

  useEffect(() => {
    updateCarousel();
    loadVideo(0, true);

    const handleResize = () => updateCarousel();
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className="justify-center bg-section-background rounded-xl sm:py-16">
      <div className="relative w-full md:px-24 px-3 mx-auto">
        <div className="overflow-hidden">
          <div
            ref={carouselRef}
            className="flex transition-transform duration-500 space-x-6"
          >
            {videoArray.map((video, i) => (
              <div
                key={i}
                ref={(el) => (slidesRef.current[i] = el)}
                className="flex-none w-full rounded-2xl"
              >
                {/* Desktop */}
                <div className="hidden md:block bg-div-background p-6 rounded-xl">
                  <p className="text-2xl font-bold">{video.title}</p>

                  <div
                    className="yt-lite w-full"
                    data-id={video.id}
                  ></div>
                </div>

                {/* Mobile */}
                <div className="block md:hidden">
                  <div
                    className="yt-lite w-full"
                    data-id={video.id}
                  ></div>
                </div>
              </div>
            ))}
          </div>
          </div> 
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-10 
                    text-white 
                    p-3 rounded-full"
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
          className="absolute right-4 top-1/2 -translate-y-1/2 z-10 
                     text-white 
                    p-3 rounded-full "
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