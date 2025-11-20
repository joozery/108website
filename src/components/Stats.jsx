
import React from 'react';
import { useInView } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';

const AnimatedCounter = ({ to, suffix }) => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, amount: 0.5 });
    const [count, setCount] = useState(0);

    useEffect(() => {
        if (!isInView) return;

        const duration = 2000;
        const steps = 60;
        const interval = duration / steps;
        
        const isDecimal = to % 1 !== 0;
        const increment = isDecimal ? to / steps : Math.ceil(to / steps);

        let currentCount = 0;
        const timer = setInterval(() => {
            currentCount += increment;
            if (currentCount >= to) {
                setCount(to);
                clearInterval(timer);
            } else {
                setCount(isDecimal ? parseFloat(currentCount.toFixed(1)) : Math.ceil(currentCount));
            }
        }, interval);

        return () => clearInterval(timer);
    }, [isInView, to]);

    return <span ref={ref}>{count}{suffix}</span>;
}

const defaultStats = [
    {
      value: 150,
      suffix: '+',
      label: 'Project success',
      description: 'Delivered across 20+ countries—from startups to top corporations.',
    },
    {
      value: 100,
      suffix: '%',
      label: 'Client efficiency',
      description: 'Clients reporting enhanced efficiency with our custom strategies.',
    },
    {
      value: 300,
      suffix: '+',
      label: 'AI innovation',
      description: 'Hours spent crafting smart AI tools to optimize workflows across key industries.',
    },
    {
      value: 75,
      suffix: '+',
      label: 'Industry recognition',
      description: 'Recognized for design, tech, and sustainability—past five years.',
    },
];

const Stats = ({ customStats }) => {
  const stats = customStats || defaultStats;
  const isProjectPage = !!customStats;

  return (
    <section id="stats-section" className="py-12 bg-white">
      <div className="container mx-auto px-6">
        {!isProjectPage && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-10">
            <div>
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 uppercase">
                OUR <span className="text-accent-green">RESULTS</span>
              </h2>
            </div>
            <div className="flex items-end">
              <p className="text-sm text-gray-600 max-w-md">
                Tangible results, not empty claims — we build efficient AI tools that scale, optimize, and save valuable hours.
              </p>
            </div>
          </div>
        )}
        
        {isProjectPage && (
            <div className="text-center mb-10">
                <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 uppercase">
                    Project <span className="text-accent-green">Impact</span>
                </h2>
            </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="bg-gray-50 p-5 rounded-2xl h-full border border-gray-200"
            >
              <div className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
                <AnimatedCounter to={stat.value} suffix={stat.suffix} />
              </div>
              <div>
                <h3 className="text-base font-bold text-gray-900 mb-1.5">{stat.label}</h3>
                <p className="text-xs text-gray-600">{stat.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
