import React from 'react';

// Brand images
import slider1 from '../../assets/images/slider-01.png';
import slider2 from '../../assets/images/slider-02.png';
import slider3 from '../../assets/images/slider-03.png';
import slider4 from '../../assets/images/slider-04.png';
import slider5 from '../../assets/images/slider-05.png';
import slider6 from '../../assets/images/slider-06.png';
import slider7 from '../../assets/images/slider-07.png';
import slider8 from '../../assets/images/slider-08.png';
import slider9 from '../../assets/images/slider-09.webp';
import slider10 from '../../assets/images/slider-10.png';
import slider11 from '../../assets/images/slider-11.png';
import slider12 from '../../assets/images/slider-12.png';
import slider13 from '../../assets/images/slider-13.webp';
import slider14 from '../../assets/images/slider-14.webp';
import slider15 from '../../assets/images/slider-15.webp';
import slider16 from '../../assets/images/slider-16.png';
import slider17 from '../../assets/images/slider-17.png';
import slider18 from '../../assets/images/slider-18.webp';
import slider19 from '../../assets/images/slider-19.png';
import slider20 from '../../assets/images/slider-20.png';
import slider21 from '../../assets/images/slider-21.png';
import slider22 from '../../assets/images/slider-22.webp';
import slider23 from '../../assets/images/slider-23.webp';
import slider24 from '../../assets/images/slider-24.webp';
import slider25 from '../../assets/images/slider-25.png';
import slider26 from '../../assets/images/slider-26.webp';
import slider27 from '../../assets/images/slider-27.png';
import slider28 from '../../assets/images/slider-28.png';
import slider29 from '../../assets/images/slider-29.png';
import slider30 from '../../assets/images/slider-30.png';


const brands = [
  slider1,
  slider2,
  slider3,
  slider4,
  slider5,
  slider6,
  slider7,
  slider8,
  slider9,
  slider10,
  slider11,
  slider12,
  slider13,
  slider14,
  slider15,
  slider16,
  slider17,
  slider18,
  slider19,
  slider20,
  slider21,
  slider22,
  slider23,
  slider24,
  slider25,
  slider26,
  slider27,
  slider28,
  slider29,
  slider30,
  
];

const BrandsSection: React.FC = () => {
  return (
    <section className="py-12 bg-gray-50 dark:bg-gray-800">
      <div className="container-custom">
        
        {/* Section Title */}
        <div className="text-center mb-20">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
            Brands We’ve <span className="text-primary-500">Worked With</span>
          </h2>
        </div>

        {/* Simple Brand Row */}
        <div className="flex flex-wrap items-center justify-center gap-16">
          {brands.map((brand, index) => (
            <div key={index} className="w-32 md:w-40">
              <img
                src={brand}
                alt="Client Brand Logo"
                className="w-full h-14 object-contain transition duration-300"
                loading="lazy"
              />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default BrandsSection;
