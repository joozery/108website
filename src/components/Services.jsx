
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus } from 'lucide-react';

const services = [{
  title: 'Digital Marketing',
  description: 'Data-driven campaigns that amplify your reach and maximize ROI across all digital channels.'
}, {
  title: 'Brand Strategy',
  description: 'Comprehensive brand positioning and strategy that resonates with your target audience.'
}, {
  title: 'Social Media Management',
  description: 'Engaging content and community management that builds authentic connections.'
}, {
  title: 'SEO/SEM',
  description: 'Strategic optimization and paid search campaigns that drive qualified traffic.'
}, {
  title: 'Content Creation',
  description: 'Compelling storytelling through video, photography, and written content.'
}, {
  title: 'Web Design',
  description: 'Beautiful, user-centric websites that convert visitors into customers.'
}];

const Services = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const handleServiceClick = index => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  const filterTags = ['Design', 'Development', 'Digital Marketing', 'SEO'];

  return (
    <section id="services" className="py-16 bg-white">
      <div className="container mx-auto px-6 relative z-10">
        <div className="mb-12">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 leading-tight text-gray-900 uppercase">
            OUR <span className="text-accent-green">SERVICES</span>
          </h2>
          <p className="text-lg md:text-xl text-gray-700 max-w-3xl mt-3">Explore the world through the lens of our visual capabilities, and find what you love.</p>
          <div className="flex flex-wrap gap-2 mt-6">
            {filterTags.map(tag => (
              <button key={tag} className="px-4 py-1.5 border border-gray-300 rounded-full text-sm text-gray-600 cursor-default uppercase">
                {tag}
              </button>
            ))}
          </div>
        </div>

        <div className="border-t border-gray-200">
          {services.map((service, index) => (
            <div key={service.title} className="border-b border-gray-200">
              <div className="flex justify-between items-center cursor-pointer py-6 group" onClick={() => handleServiceClick(index)}>
                <div className="flex items-center gap-3">
                  <h3 className={`text-2xl md:text-3xl font-bold transition-colors duration-300 ${activeIndex === index ? 'text-gray-900' : 'text-gray-400 group-hover:text-gray-600'}`}>
                    {service.title}
                  </h3>
                  {activeIndex === index && (
                    <motion.div
                      className="w-3 h-3 bg-accent-green rounded-full"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                    />
                  )}
                </div>
                
                <motion.div 
                  className="text-accent-green" 
                  animate={{ rotate: activeIndex === index ? 45 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <Plus size={32} className={`${activeIndex === index ? 'text-accent-green' : 'text-gray-400 group-hover:text-gray-600'} transition-colors`} />
                </motion.div>
              </div>
              
              <AnimatePresence>
                {activeIndex === index && (
                  <motion.div
                    initial={{ opacity: 0, height: 0, y: -20 }}
                    animate={{ opacity: 1, height: 'auto', y: 0 }}
                    exit={{ opacity: 0, height: 0, y: -20 }}
                    transition={{ duration: 0.4, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <div className="pb-6 pr-12">
                      <p className="text-base text-gray-600 max-w-2xl">{service.description}</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
