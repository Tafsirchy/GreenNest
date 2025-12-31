import React, { useEffect, useState } from "react";
import { Link } from "react-router";
import { motion, AnimatePresence } from "framer-motion";
import { DollarSign, Star, Eye, Sparkles } from "lucide-react";

const Loading = () => (
  <div className="flex flex-col items-center gap-4">
    <motion.div
      className="w-16 h-16 border-4 border-[#A3B18A] border-t-transparent rounded-full"
      animate={{ rotate: 360 }}
      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
    />
    <motion.p
      className="text-[#2F4F2F] font-semibold"
      animate={{ opacity: [0.5, 1, 0.5] }}
      transition={{ duration: 1.5, repeat: Infinity }}
    >
      Loading plants...
    </motion.p>
  </div>
);

const IndoorPlants = () => {
  const [indoorPlants, setIndoorPlants] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("plants.json")
      .then((res) => res.json())
      .then((data) => {
        setIndoorPlants(data);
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
        ease: [0.25, 0.46, 0.45, 0.94],
      },
    },
  };

  const imageVariants = {
    rest: { scale: 1 },
    hover: {
      scale: 1.1,
      transition: {
        duration: 0.4,
        ease: "easeOut",
      },
    },
  };

  const badgeVariants = {
    initial: { scale: 0, rotate: -180 },
    animate: {
      scale: 1,
      rotate: 0,
      transition: {
        type: "spring",
        stiffness: 200,
        damping: 10,
      },
    },
  };

  const buttonVariants = {
    rest: { scale: 1 },
    hover: {
      scale: 1.05,
      transition: {
        duration: 0.2,
        ease: "easeInOut",
      },
    },
    tap: { scale: 0.95 },
  };

  if (loading) {
    return (
      <div className="min-h-screen flex justify-center items-center bg-gradient-to-br from-[#F5F0E1] via-[#FAF5EF] to-[#F5F0E1]">
        <Loading />
      </div>
    );
  }

  return (
    <div className="py-16 bg-gradient-to-br from-[#F5F0E1] via-[#FAF5EF] to-[#F5F0E1] min-h-screen relative overflow-hidden">
      {/* Animated background decorations */}
      <motion.div
        className="absolute top-20 right-10 w-40 h-40 bg-[#8FA373] opacity-5 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          x: [0, 30, 0],
          y: [0, -20, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="absolute bottom-20 left-10 w-32 h-32 bg-[#A3B18A] opacity-5 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.3, 1],
          x: [0, -40, 0],
          y: [0, 30, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Title Section */}
      <motion.div
        className="text-center mb-12 relative"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <motion.h1
          className="text-5xl md:text-6xl font-bold text-[#2F4F2F] relative inline-block"
          animate={{
            textShadow: [
              "0 0 0px rgba(47, 79, 47, 0.3)",
              "0 0 20px rgba(47, 79, 47, 0.2)",
              "0 0 0px rgba(47, 79, 47, 0.3)",
            ],
          }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          Top Rated Indoor Plants
          <motion.div
            className="absolute -top-4 -right-4"
            animate={{
              scale: [1, 1.2, 1],
              rotate: [0, 180, 360],
            }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            <Sparkles className="w-6 h-6 text-[#A3B18A]" />
          </motion.div>
        </motion.h1>

        <motion.div
          className="mt-4 mx-auto w-32 h-1 bg-gradient-to-r from-transparent via-[#8FA373] to-transparent"
          initial={{ width: 0 }}
          animate={{ width: "8rem" }}
          transition={{ duration: 0.8, delay: 0.3 }}
        />
      </motion.div>

      {/* Plants Grid */}
      <motion.div
        className="w-11/12 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <AnimatePresence>
          {indoorPlants.map((plant, index) => (
            <motion.div
              key={plant.plantId}
              variants={cardVariants}
              layout
              className="group"
            >
              <motion.div
                className="bg-white rounded-2xl shadow-lg overflow-hidden h-full flex flex-col relative"
                initial="rest"
                whileHover="hover"
                animate="rest"
              >
                {/* Image Container */}
                <div className="relative overflow-hidden h-64">
                  <motion.img
                    src={plant.image}
                    className="w-full h-full object-cover"
                    variants={imageVariants}
                    alt={plant.plantName}
                  />

                  {/* Gradient Overlay on Hover */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-t from-[#2F4F2F]/60 to-transparent opacity-0 group-hover:opacity-100"
                    transition={{ duration: 0.3 }}
                  />

                  {/* NEW Badge */}
                  <motion.div
                    className="absolute top-4 right-4 bg-[#A3B18A] text-white px-4 py-1.5 rounded-full font-bold text-sm shadow-lg"
                    variants={badgeVariants}
                    initial="initial"
                    animate="animate"
                    custom={index}
                  >
                    NEW
                  </motion.div>

                  {/* Quick View Icon */}
                  <motion.div
                    className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm p-2 rounded-full opacity-0 group-hover:opacity-100"
                    initial={{ scale: 0, rotate: -90 }}
                    whileHover={{ scale: 1, rotate: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Eye className="w-5 h-5 text-[#2F4F2F]" />
                  </motion.div>
                </div>

                {/* Content */}
                <div className="p-6 flex-1 flex flex-col">
                  <motion.h2
                    className="text-2xl font-bold text-[#2F4F2F] mb-4"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 + 0.3 }}
                  >
                    {plant.plantName}
                  </motion.h2>

                  {/* Price and Rating */}
                  <motion.div
                    className="flex items-center justify-between gap-3 mb-6"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 + 0.4 }}
                  >
                    <motion.div
                      className="bg-[#E6E2D3] font-bold text-lg px-4 py-2.5 rounded-xl flex items-center gap-2 text-[#2F4F2F] shadow-sm"
                      whileHover={{ scale: 1.05, backgroundColor: "#DDD8C9" }}
                    >
                      <DollarSign className="w-5 h-5 text-[#8FA373]" />
                      {plant.price}
                    </motion.div>

                    <motion.div
                      className="bg-[#E6E2D3]/80 px-4 py-2.5 text-[#2F4F2F] rounded-xl flex items-center gap-2 font-bold text-lg shadow-sm"
                      whileHover={{ scale: 1.05, backgroundColor: "#DDD8C9" }}
                    >
                      <Star className="w-5 h-5 text-[#A3B18A] fill-[#A3B18A]" />
                      {plant.rating}
                    </motion.div>
                  </motion.div>

                  {/* Button */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 + 0.5 }}
                    className="mt-auto"
                  >
                    <Link to={`/plantDetails/${plant.plantId}`}>
                      <motion.button
                        className="w-full bg-[#A3B18A] text-white font-semibold py-3.5 rounded-xl shadow-md relative overflow-hidden group"
                        variants={buttonVariants}
                        whileHover="hover"
                        whileTap="tap"
                      >
                        <motion.div
                          className="absolute inset-0 bg-[#8FA373]"
                          initial={{ x: "-100%" }}
                          whileHover={{ x: 0 }}
                          transition={{ duration: 0.3 }}
                        />
                        <span className="relative flex items-center justify-center gap-2">
                          View Details
                          <motion.span
                            animate={{ x: [0, 5, 0] }}
                            transition={{ duration: 1.5, repeat: Infinity }}
                          >
                            →
                          </motion.span>
                        </span>
                      </motion.button>
                    </Link>
                  </motion.div>
                </div>

                {/* Decorative corner accent */}
                <motion.div
                  className="absolute bottom-0 right-0 w-20 h-20 bg-gradient-to-tl from-[#8FA373]/10 to-transparent rounded-tl-full opacity-0 group-hover:opacity-100"
                  transition={{ duration: 0.4 }}
                />
              </motion.div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};

export default IndoorPlants;
