import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import { FaLeaf } from "react-icons/fa";
import { motion } from "framer-motion";
import price from "../assets/dollar.png";
import available from "../assets/tree.png";
import ratings from "../assets/star.png";
import Loading from "../Components/Loading";

const PlantDetails = () => {
  const { id } = useParams();
  const [plant, setPlant] = useState(null);

  useEffect(() => {
    fetch("/plants.json")
      .then((res) => res.json())
      .then((data) => {
        const foundPlant = data.find((item) => item.plantId == id);
        setPlant(foundPlant);
      });
  }, [id]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  const imageVariants = {
    hidden: { opacity: 0, scale: 0.8, x: -50 },
    visible: {
      opacity: 1,
      scale: 1,
      x: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  const statsVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.5 },
    },
    hover: {
      scale: 1.1,
      transition: { duration: 0.3 },
    },
  };

  return (
    <div>
      <header>
        <Navbar />
      </header>
      <main className="bg-[#F5F0E130]">
        <div className="w-11/12 mx-auto pt-5 pb-10">
          {plant ? (
            <motion.div
              className="py-10"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              <motion.div className="text-center mb-10" variants={itemVariants}>
                <h1 className="flex items-center justify-center gap-3 text-4xl font-semibold text-[#2F4F2F]">
                  <motion.div
                    animate={{
                      y: [0, -10, 0],
                      rotate: [0, 5, -5, 0],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  >
                    <FaLeaf className="w-12 h-12 text-[#8FA373]" />
                  </motion.div>
                  {plant.plantName}
                </h1>
              </motion.div>

              <div className="w-11/12 mx-auto flex flex-col lg:flex-row items-center justify-between gap-10">
                <motion.div
                  className="w-full lg:w-1/2 flex justify-center"
                  variants={imageVariants}
                >
                  <motion.img
                    className="w-auto h-[300px] lg:w-[500px] lg:h-[500px] rounded-2xl shadow-md object-cover"
                    src={plant.image}
                    alt={plant.plantName}
                    whileHover={{
                      scale: 1.05,
                      rotate: 2,
                      transition: { duration: 0.4 },
                    }}
                  />
                </motion.div>

                <motion.div
                  className="w-full lg:w-1/2 flex flex-col items-center lg:items-start text-center lg:text-left text-[#2F4F2F]"
                  variants={itemVariants}
                >
                  <motion.p
                    className="text-[#5B5B3A] text-2xl mb-5 font-semibold"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                  >
                    {plant.description}
                  </motion.p>

                  <motion.div
                    className="flex justify-between items-center gap-10 pb-10 font-semibold"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.5 }}
                  >
                    <motion.div
                      className="flex justify-center items-center gap-3"
                      variants={statsVariants}
                      whileHover="hover"
                    >
                      <img className="w-10 h-10" src={price} alt="Price" />
                      <p className="text-2xl font-bold">{plant.price}$</p>
                    </motion.div>

                    <motion.div
                      className="flex justify-center items-center gap-3"
                      variants={statsVariants}
                      whileHover="hover"
                    >
                      <img className="w-10 h-10" src={ratings} alt="Rating" />
                      <p className="text-2xl font-bold">{plant.rating}</p>
                    </motion.div>

                    <motion.div
                      className="flex justify-center items-center gap-3"
                      variants={statsVariants}
                      whileHover="hover"
                    >
                      <img className="w-10 h-10" src={available} alt="Stock" />
                      <p className="text-2xl font-bold">
                        {plant.availableStock}
                      </p>
                    </motion.div>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.7 }}
                  >
                    <Link
                      to="/consultation"
                      className="bg-[#043915] px-12 py-3 text-white rounded-lg font-semibold hover:bg-[#8FA373] transition-all hover:duration-500 inline-block"
                    >
                      <motion.span
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="block"
                      >
                        Book Consultation
                      </motion.span>
                    </Link>
                  </motion.div>
                </motion.div>
              </div>
            </motion.div>
          ) : (
            <Loading />
          )}
        </div>
      </main>
      <footer>
        <Footer />
      </footer>
    </div>
  );
};

export default PlantDetails;
