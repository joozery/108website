import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import ContactChannels from '@/components/ContactChannels';

const pageVariants = {
  initial: {
    opacity: 0,
    y: 20
  },
  in: {
    opacity: 1,
    y: 0
  },
  out: {
    opacity: 0,
    y: -20
  }
};

const pageTransition = {
  type: 'tween',
  ease: 'anticipate',
  duration: 0.5
};

const Contact = () => {
  return (
    <motion.div 
      initial="initial" 
      animate="in" 
      exit="out" 
      variants={pageVariants} 
      transition={pageTransition}
      className="pt-16"
    >
      <Helmet>
        <title>ติดต่อเรา - 108 Alu-Net</title>
        <meta name="description" content="ติดต่อ 108 Alu-Net ผู้เชี่ยวชาญด้านอลูมิเนียมและตาข่ายคุณภาพสูง โทร 02-9067100 หรือแชท LINE @108alunet" />
      </Helmet>
      
      <ContactChannels />
    </motion.div>
  );
};

export default Contact;