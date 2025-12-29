import React, { useEffect, useRef, useState } from 'react';
import { technologies } from '../../data/mock';

const TechStackSection = () => {
  const scrollRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const scrollContainer = scrollRef.current;
    if (!scrollContainer) return;

    let scrollPosition = 0;
    let animationId;

    const scroll = () => {
      if (!isHovered) {
        scrollPosition += 1;
        if (scrollPosition >= scrollContainer.scrollWidth / 2) {
          scrollPosition = 0;
        }
        scrollContainer.scrollLeft = scrollPosition;
      }
      animationId = requestAnimationFrame(scroll);
    };

    animationId = requestAnimationFrame(scroll);

    return () => cancelAnimationFrame(animationId);
  }, [isHovered]);

  // Duplicate technologies for infinite scroll effect
  const duplicatedTechs = [...technologies, ...technologies, ...technologies];

  return (
    <section className="py-16 bg-gray-50 dark:bg-gray-800 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <h3 className="text-center text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-2">
          Technologies We Master
        </h3>
        <p className="text-center text-gray-600 dark:text-gray-400">
          Leveraging cutting-edge tools to build exceptional solutions
        </p>
      </div>

      {/* Horizontal Scrolling Container */}
      <div
        ref={scrollRef}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="flex gap-12 overflow-x-hidden py-8 cursor-pointer"
        style={{ scrollBehavior: 'auto' }}
      >
        {duplicatedTechs.map((tech, index) => (
          <div
            key={`${tech.name}-${index}`}
            className="flex-shrink-0 w-32 h-32 bg-white dark:bg-gray-900 rounded-2xl shadow-lg hover:shadow-2xl flex flex-col items-center justify-center p-6 transform hover:scale-110 transition-all duration-300 group"
          >
            <img
              src={tech.icon}
              alt={tech.name}
              className="w-16 h-16 object-contain mb-3 group-hover:scale-110 transition-transform duration-300"
              onError={(e) => {
                e.target.style.display = 'none';
              }}
            />
            <span className="text-xs font-medium text-gray-700 dark:text-gray-300 text-center">
              {tech.name}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TechStackSection;