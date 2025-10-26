import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

const HeroSlider = () => {
  const slides = [
    {
      id: 1,
      title: 'Capture Your World',
      subtitle: 'In Motion: ZOSMA',
      description: 'The Dune Pocket Pro V2.0, created by JPA, is a unique of innovation',
      buttonText: 'List your Products Now',
      bgColor: 'from-blue-500/20 to-indigo-500/20',
      image: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=800&q=80',
    },
    {
      id: 2,
      title: 'Latest Technology',
      subtitle: 'Smart & Stylish',
      description: 'Experience the future with our cutting-edge collection',
      buttonText: 'Explore',
      bgColor: 'from-purple-500/20 to-pink-500/20',
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80',
    },
    {
      id: 3,
      title: 'Premium Quality',
      subtitle: 'Crafted to Perfection',
      description: 'Discover products that combine style, quality, and innovation',
      buttonText: 'Learn More',
      bgColor: 'from-green-500/20 to-teal-500/20',
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80',
    },
  ];

  return (
    <div className="relative w-full h-[500px] md:h-[600px] mb-12">
      <Swiper
        modules={[Autoplay, Pagination, Navigation]}
        spaceBetween={0}
        slidesPerView={1}
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
        }}
        navigation
        loop
        className="h-full rounded-2xl overflow-hidden"
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div className={`relative w-full h-full bg-gradient-to-r ${slide.bgColor} flex items-center`}>
              <div className="absolute inset-0 overflow-hidden">
                <img
                  src={slide.image}
                  alt={slide.title}
                  className="w-full h-full object-cover opacity-30"
                />
              </div>

              <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                <div className="grid md:grid-cols-2 gap-8 items-center">
                  <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="text-left"
                  >
                    <p className="text-sm md:text-base font-medium text-gray-700 mb-2">
                      {slide.subtitle}
                    </p>
                    <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-4 leading-tight">
                      {slide.title}
                    </h1>
                    <p className="text-gray-600 text-base md:text-lg mb-8 max-w-md">
                      {slide.description}
                    </p>
                    <button className="gradient-primary text-white px-8 py-3 rounded-full font-semibold hover:scale-105 transition-transform shadow-lg flex items-center space-x-2 group">
                      <span>{slide.buttonText}</span>
                      <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="hidden md:flex justify-center"
                  >
                    <div className="relative">
                      <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-indigo-400 rounded-full blur-3xl opacity-30 animate-pulse" />
                      <img
                        src={slide.image}
                        alt={slide.title}
                        className="relative w-96 h-96 object-cover rounded-2xl shadow-2xl"
                      />
                    </div>
                  </motion.div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default HeroSlider;
