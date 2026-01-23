'use client'

import { Headphones, Shield, Users, Zap } from "lucide-react"
import { motion } from "framer-motion"

const HomeDivider = () => {
  
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1, 
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.5, ease: "easeOut" } 
    },
  }

  const dividerItems = [
    { icon: <Shield size={20} className="text-primary-200" />, text: "Worldwide Regulated Broker" },
    { icon: <Zap size={20} className="text-primary-200" />, text: "Leverage up to 1:400" },
    { icon: <Users size={20} className="text-primary-200" />, text: "Dedicated Account Manager" },
    { icon: <Headphones size={20} className="text-primary-200" />, text: "24/5 Support" },
  ]

  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      className="bg-dark-900 min-h-16 flex md:flex-row flex-col justify-center items-center p-5 gap-5 md:gap-10 lg:gap-16"
    >
      {dividerItems.map((item, index) => (
        <motion.div 
          key={index}
          variants={itemVariants}
          className="flex items-center w-fit gap-2"
        >
          {item.icon}
         
          <span className="text-white-100 text-sm whitespace-nowrap">
            {item.text}
          </span>
        </motion.div>
      ))}
    </motion.div>
  )
}

export default HomeDivider