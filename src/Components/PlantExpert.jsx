import React, { useEffect, useState } from "react";
import { Sprout, Award, Star } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Loading from "./Loading";

const PlantExpert = () => {
  const [experts, setExperts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("expert.json")
      .then((res) => res.json())
      .then((data) => {
        setExperts(data);
        setLoading(false);
      })
      .catch((error) => {
        console.log(error);
        setLoading(false);
      });
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const cardVariants = {
    hidden: {
      opacity: 0,
      y: 50,
      scale: 0.9,
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut",
      },
    },
  };

  const titleVariants = {
    hidden: { opacity: 0, y: -30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  const imageVariants = {
    hover: {
      scale: 1.1,
      transition: { duration: 0.4, ease: "easeOut" },
    },
  };

  if (loading) {
    return (
      <div className="min-h-screen flex justify-center items-center">
        <Loading />
      </div>
    );
  }

  return (
    <div className="py-16 bg-[#F5F0E1] hover:bg-[#F5F0E120] transition-colors duration-1000 relative overflow-hidden">
      {/* Decorative floating elements */}
      <motion.div
        className="absolute top-20 left-10 text-[#2F4F2F]/10"
        animate={{
          y: [0, -20, 0],
          rotate: [0, 10, -10, 0],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <Sprout size={80} />
      </motion.div>
      <motion.div
        className="absolute bottom-20 right-10 text-[#2F4F2F]/10"
        animate={{
          y: [0, 20, 0],
          rotate: [0, -10, 10, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <Sprout size={100} />
      </motion.div>

      <motion.div
        variants={titleVariants}
        initial="hidden"
        animate="visible"
        className="text-center mb-12"
      >
        <motion.div
          className="inline-flex items-center justify-center gap-3 mb-4"
          animate={{
            y: [0, -5, 0],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <Sprout className="text-[#2F4F2F]" size={40} />
          <h1 className="text-5xl font-semibold text-[#2F4F2F]">
            Meet Our Green Experts
          </h1>
          <Sprout className="text-[#2F4F2F]" size={40} />
        </motion.div>
        <motion.p
          className="text-[#5B5B3A] text-lg max-w-2xl mx-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          Passionate professionals dedicated to helping your garden thrive
        </motion.p>
      </motion.div>

      <motion.div
        className="w-11/12 mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {experts.map((expert, index) => (
          <motion.div
            key={expert.id}
            variants={cardVariants}
            whileHover={{
              y: -10,
              boxShadow: "0 20px 40px rgba(47, 79, 47, 0.15)",
            }}
            className="card bg-[#FAF5EF] shadow-md rounded-2xl overflow-hidden relative group"
          >
            {/* Badge */}
            <motion.div
              className="absolute top-4 right-4 z-10 bg-[#2F4F2F] text-white p-2 rounded-full"
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{
                delay: index * 0.1 + 0.5,
                type: "spring",
                stiffness: 200,
              }}
              whileHover={{
                scale: 1.2,
                rotate: 360,
                transition: { duration: 0.5 },
              }}
            >
              <Award size={20} />
            </motion.div>

            {/* Image container */}
            <motion.figure className="overflow-hidden relative">
              <motion.div className="absolute inset-0 bg-gradient-to-t from-[#2F4F2F]/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10" />
              <motion.img
                src={expert.img}
                className="h-60 w-full object-cover"
                alt={expert.name}
                variants={imageVariants}
                whileHover="hover"
              />

              {/* Decorative corner */}
              <motion.div
                className="absolute bottom-0 right-0 w-16 h-16 bg-[#FAF5EF] rounded-tl-full opacity-0 group-hover:opacity-100"
                initial={{ scale: 0 }}
                whileHover={{ scale: 1 }}
                transition={{ duration: 0.3 }}
              />
            </motion.figure>

            <motion.div
              className="card-body text-[#2F4F2F] p-5"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: index * 0.1 + 0.3 }}
            >
              <motion.h2
                className="text-xl font-bold mb-2 flex items-center gap-2"
                whileHover={{ x: 5 }}
                transition={{ duration: 0.2 }}
              >
                {expert.name}
                <motion.div
                  animate={{
                    rotate: [0, 15, -15, 0],
                    scale: [1, 1.1, 1],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: index * 0.2,
                  }}
                >
                  <Sprout size={18} className="text-green-600" />
                </motion.div>
              </motion.h2>

              <motion.p
                className="text-[#5B5B3A] text-sm flex items-start gap-2"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 + 0.4 }}
              >
                <Star
                  size={16}
                  className="text-amber-500 mt-0.5 flex-shrink-0"
                />
                <span>{expert.specialization}</span>
              </motion.p>

              {/* Hover action hint */}
              <motion.div
                className="mt-3 pt-3 border-t border-[#2F4F2F]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                initial={{ y: 10 }}
                whileHover={{ y: 0 }}
              >
                <motion.p
                  className="text-xs text-[#2F4F2F]/60 text-center"
                  animate={{
                    opacity: [0.6, 1, 0.6],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                >
                  View Profile →
                </motion.p>
              </motion.div>
            </motion.div>

            {/* Animated border on hover */}
            <motion.div
              className="absolute inset-0 border-2 border-[#2F4F2F] rounded-2xl opacity-0 group-hover:opacity-100"
              initial={{ scale: 0.95 }}
              whileHover={{ scale: 1 }}
              transition={{ duration: 0.3 }}
            />
          </motion.div>
        ))}
      </motion.div>

      {/* Bottom decorative text */}
      <motion.div
        className="text-center mt-12"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.6 }}
      >
        <motion.p
          className="text-[#5B5B3A] text-sm"
          animate={{
            opacity: [0.5, 1, 0.5],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          Hover over cards to explore more
        </motion.p>
      </motion.div>
    </div>
  );
};

export default PlantExpert;
