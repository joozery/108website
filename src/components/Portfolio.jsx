
import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
const projects = [{
  id: 1,
  slug: 'social-media-app',
  title: 'Next-Gen Banking UI',
  description: 'A dark-themed social media application interface shown on a smartphone.',
  imgKey: "dark mode social media app on phone"
}, {
  id: 2,
  slug: 'fintech-dashboard',
  title: 'Fintech Dashboard',
  description: 'A fintech application dashboard with payment details, displayed on a smartphone next to a keyboard.',
  imgKey: "fintech app on phone next to keyboard"
}, {
  id: 3,
  slug: 'digital-marketing-agency-site',
  title: 'Digital Marketing Agency Site',
  description: 'A digital marketing agency website homepage, shown on a smartphone with a sleek, modern design.',
  imgKey: "digital marketing agency website on phone"
}];
const Portfolio = () => {
  const navigate = useNavigate();
  const handleProjectClick = slug => {
    navigate(`/project/${slug}`);
  };
  return <section id="portfolio" className="py-12 bg-white">
      <div className="container mx-auto px-6">
        <div className="flex flex-wrap justify-between items-end gap-5 mb-10">
          <div className="w-full lg:w-1/2">
            <div className="inline-block px-3 py-1 border border-gray-300 rounded-full text-xs mb-3 uppercase">
              Portfolio
            </div>
            <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-gray-900 leading-tight uppercase">
              Explore our portfolio of <span className="text-accent-green">creative solutions</span>
            </h2>
          </div>
          <div className="w-full lg:w-1/3">
            <p className="text-sm text-gray-600">
              Explore our portfolio full of creative solutions, from branding and web design to marketing campaigns that drive results.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          <div className="group relative aspect-[4/3] rounded-2xl overflow-hidden cursor-pointer" onClick={() => handleProjectClick('social-media-app')}>
            <img class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" alt="A dark-themed social media application interface shown on a smartphone" src="https://horizons-cdn.hostinger.com/8a9e0fa3-4410-4ec3-8807-384461b35677/tech-daily-lkyv7faumza-unsplash-2-FOBCl.jpg" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>
            <div className="absolute bottom-0 left-0 p-4 w-full transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
              <div className="flex justify-between items-end">
                <div>
                  <h3 className="text-lg font-bold text-white mb-1">Next-Gen Banking UI</h3>
                </div>
                <div className="bg-white/10 backdrop-blur-sm p-2.5 rounded-full">
                  <ArrowUpRight className="w-4 h-4 text-white" />
                </div>
              </div>
            </div>
          </div>

          <div className="group relative aspect-[4/3] rounded-2xl overflow-hidden cursor-pointer" onClick={() => handleProjectClick('fintech-dashboard')}>
            <img class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" alt="A fintech application dashboard with payment details, displayed on a smartphone next to a keyboard" src="https://horizons-cdn.hostinger.com/8a9e0fa3-4410-4ec3-8807-384461b35677/gemini_generated_image_n6u5epn6u5epn6u5-5abrf-2-W2Hon.jpg" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>
            <div className="absolute bottom-0 left-0 p-6 w-full transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
              <div className="flex justify-between items-end">
                <div>
                  <h3 className="text-xl font-bold text-white mb-1">Fintech Dashboard</h3>
                </div>
                <div className="bg-white/10 backdrop-blur-sm p-3 rounded-full">
                  <ArrowUpRight className="w-5 h-5 text-white" />
                </div>
              </div>
            </div>
          </div>

          <div className="group relative aspect-[4/3] rounded-2xl overflow-hidden cursor-pointer" onClick={() => handleProjectClick('digital-marketing-agency-site')}>
            <img class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" alt="A digital marketing agency website homepage, shown on a smartphone with a sleek, modern design" src="https://horizons-cdn.hostinger.com/8a9e0fa3-4410-4ec3-8807-384461b35677/sumup-vsyr_mbh7q4-unsplash-2-Hxitr.jpg" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>
            <div className="absolute bottom-0 left-0 p-6 w-full transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
              <div className="flex justify-between items-end">
                <div>
                  <h3 className="text-xl font-bold text-white mb-1">Digital Marketing Agency Site</h3>
                </div>
                <div className="bg-white/10 backdrop-blur-sm p-3 rounded-full">
                  <ArrowUpRight className="w-5 h-5 text-white" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>;
};
export default Portfolio;
