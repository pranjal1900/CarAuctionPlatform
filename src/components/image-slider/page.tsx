import { useState } from "react";
import Image from "next/image";

const ImageSlider = ({ images }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Number of images to show at once
  const imagesPerPage = 3;

  // Function to go to the next image
  const nextSlide = () => {
    if (currentIndex < images.length - 1) {
      setCurrentIndex(currentIndex + 1);  // Move one image at a time
    }
  };

  // Function to go to the previous image
  const prevSlide = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);  // Move one image at a time
    }
  };

  return (
    <div className="relative w-full">
      {/* Image grid showing 3 images at a time */}
      <div className="grid grid-cols-3 px-2 gap-4">
        {images.slice(currentIndex, currentIndex + imagesPerPage).map((image, index) => (
          <div className="relative w-full h-[500px]" key={index}>
            <Image
              src={image || "/white-car.png"}
              alt="White Car"
              fill
              className="w-full h-2/3 object-cover"
            />
          </div>
        ))}
      </div>

      {/* Left navigation button */}
      {currentIndex > 0 && (
        <button
          className="absolute left-0 top-1/2 transform -translate-y-1/2 bg-red-500 text-white p-2"
          onClick={prevSlide}
        >
          &#8592;
        </button>
      )}

      {/* Right navigation button */}
      {currentIndex < images.length - imagesPerPage && (
        <button
          className="absolute right-0 top-1/2 transform -translate-y-1/2 bg-red-500 text-white p-2"
          onClick={nextSlide}
        >
          &#8594;
        </button>
      )}
    </div>
  );
};

export default ImageSlider;
