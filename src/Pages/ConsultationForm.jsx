import React, { useState } from "react";
import { toast } from "react-toastify";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle, X, Calendar, Mail, User } from "lucide-react";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";

const ConsultationForm = () => {
  const [focusedField, setFocusedField] = useState(null);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [consultationData, setConsultationData] = useState({
    name: "",
    email: "",
  });
  const [formData, setFormData] = useState({ name: "", email: "" });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleConsultation = (e) => {
    e.preventDefault();

    console.log("Consultation Request:", formData.name, formData.email);

    // Store consultation data
    setConsultationData({ name: formData.name, email: formData.email });

    // Show confirmation popup
    setShowConfirmation(true);

    toast.success("Your consultation has been booked successfully!");

    // Reset form
    setFormData({ name: "", email: "" });
  };

  const closeConfirmation = () => {
    setShowConfirmation(false);
  };

  const containerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
        staggerChildren: 0.12,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  const overlayVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { duration: 0.3 },
    },
    exit: {
      opacity: 0,
      transition: { duration: 0.3 },
    },
  };

  const popupVariants = {
    hidden: {
      opacity: 0,
      scale: 0.8,
      y: 50,
    },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: [0.25, 0.46, 0.45, 0.94],
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
    exit: {
      opacity: 0,
      scale: 0.8,
      y: 50,
      transition: { duration: 0.3 },
    },
  };

  const checkmarkVariants = {
    hidden: { scale: 0, rotate: -180 },
    visible: {
      scale: 1,
      rotate: 0,
      transition: {
        type: "spring",
        stiffness: 200,
        damping: 15,
      },
    },
  };

  const detailVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.4 },
    },
  };

  return (
    <div>
      <Navbar />
      <div className="hero bg-base-200 min-h-screen bg-gradient-to-br from-[#f3faef] to-[#d3e6dd] flex justify-center items-center relative overflow-hidden">
        {/* Decorative floating elements */}
        <motion.div
          className="absolute top-20 left-10 w-20 h-20 bg-green-200/20 rounded-full blur-xl"
          animate={{
            y: [0, -30, 0],
            x: [0, 20, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-20 right-10 w-32 h-32 bg-amber-200/20 rounded-full blur-xl"
          animate={{
            y: [0, 30, 0],
            x: [0, -20, 0],
            scale: [1, 1.3, 1],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        <motion.div
          className="card max-w-md w-full border backdrop-blur-lg bg-white/10 border-white/20 shadow-2xl rounded-2xl relative"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          whileHover={{
            y: -8,
            boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
            transition: { duration: 0.3 },
          }}
        >
          {/* Decorative corner accents */}
          <motion.div
            className="absolute -top-3 -left-3 w-6 h-6 border-t-4 border-l-4 border-[#043915] rounded-tl-lg"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, duration: 0.4 }}
          />
          <motion.div
            className="absolute -bottom-3 -right-3 w-6 h-6 border-b-4 border-r-4 border-[#043915] rounded-br-lg"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, duration: 0.4 }}
          />

          <div className="card-body">
            <motion.div variants={itemVariants}>
              <h1 className="text-3xl font-bold text-center py-4 border-b-2 border-[#043915]/20 text-[#043915]">
                <motion.span
                  animate={{
                    opacity: [1, 0.7, 1],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                >
                  🌿
                </motion.span>{" "}
                Book Consultation
              </h1>
            </motion.div>

            <div className="mt-6 space-y-5">
              <motion.div variants={itemVariants} className="relative">
                <label className="label text-[#043915] font-semibold text-base mb-2 block">
                  Name
                </label>
                <motion.div
                  animate={
                    focusedField === "name" ? { scale: 1.02 } : { scale: 1 }
                  }
                  transition={{ duration: 0.2 }}
                >
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="input w-full px-4 py-3 rounded-lg border-2 border-white/30 bg-white/50 backdrop-blur-sm focus:border-[#043915] focus:outline-none transition-all duration-300 text-[#043915] placeholder-gray-500"
                    placeholder="Enter your name"
                    required
                    onFocus={() => setFocusedField("name")}
                    onBlur={() => setFocusedField(null)}
                  />
                </motion.div>
                <AnimatePresence>
                  {focusedField === "name" && (
                    <motion.div
                      className="absolute -bottom-1 left-0 h-0.5 bg-gradient-to-r from-[#043915] to-[#046b21]"
                      initial={{ width: 0 }}
                      animate={{ width: "100%" }}
                      exit={{ width: 0 }}
                      transition={{ duration: 0.3 }}
                    />
                  )}
                </AnimatePresence>
              </motion.div>

              <motion.div variants={itemVariants} className="relative">
                <label className="label text-[#043915] font-semibold text-base mb-2 block">
                  Email
                </label>
                <motion.div
                  animate={
                    focusedField === "email" ? { scale: 1.02 } : { scale: 1 }
                  }
                  transition={{ duration: 0.2 }}
                >
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="input w-full px-4 py-3 rounded-lg border-2 border-white/30 bg-white/50 backdrop-blur-sm focus:border-[#043915] focus:outline-none transition-all duration-300 text-[#043915] placeholder-gray-500"
                    placeholder="Enter your email"
                    required
                    onFocus={() => setFocusedField("email")}
                    onBlur={() => setFocusedField(null)}
                  />
                </motion.div>
                <AnimatePresence>
                  {focusedField === "email" && (
                    <motion.div
                      className="absolute -bottom-1 left-0 h-0.5 bg-gradient-to-r from-[#043915] to-[#046b21]"
                      initial={{ width: 0 }}
                      animate={{ width: "100%" }}
                      exit={{ width: 0 }}
                      transition={{ duration: 0.3 }}
                    />
                  )}
                </AnimatePresence>
              </motion.div>

              <motion.div variants={itemVariants}>
                <motion.button
                  onClick={handleConsultation}
                  className="btn mt-6 bg-[#043915] hover:bg-[#046b21] text-white w-full py-3 rounded-lg font-semibold text-lg relative overflow-hidden"
                  whileHover={{
                    scale: 1.05,
                    boxShadow: "0 10px 25px rgba(4, 57, 21, 0.4)",
                  }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                >
                  <motion.span
                    className="relative z-10"
                    animate={{
                      y: [0, -2, 0],
                    }}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  >
                    Book Now ✓
                  </motion.span>
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-[#046b21] to-[#043915]"
                    initial={{ x: "-100%" }}
                    whileHover={{ x: 0 }}
                    transition={{ duration: 0.3 }}
                  />
                </motion.button>
              </motion.div>
            </div>

            <motion.p
              className="text-center text-sm text-gray-600 mt-4"
              variants={itemVariants}
              animate={{
                opacity: [0.6, 1, 0.6],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              We'll get back to you within 24 hours
            </motion.p>
          </div>
        </motion.div>

        {/* Confirmation Popup */}
        <AnimatePresence>
          {showConfirmation && (
            <>
              {/* Backdrop */}
              <motion.div
                className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
                variants={overlayVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                onClick={closeConfirmation}
              />

              {/* Popup */}
              <motion.div
                className="fixed inset-0 flex items-center justify-center z-50 p-4"
                variants={overlayVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
              >
                <motion.div
                  className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 relative overflow-hidden"
                  variants={popupVariants}
                  onClick={(e) => e.stopPropagation()}
                >
                  {/* Decorative background */}
                  <motion.div
                    className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[#043915]/10 to-transparent rounded-full blur-2xl"
                    animate={{
                      scale: [1, 1.2, 1],
                      opacity: [0.3, 0.5, 0.3],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  />

                  {/* Close button */}
                  <motion.button
                    onClick={closeConfirmation}
                    className="absolute top-4 right-4 p-2 rounded-full hover:bg-gray-100 transition-colors"
                    whileHover={{ scale: 1.1, rotate: 90 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <X className="w-5 h-5 text-gray-500" />
                  </motion.button>

                  {/* Success icon */}
                  <motion.div
                    className="flex justify-center mb-6"
                    variants={checkmarkVariants}
                  >
                    <div className="relative">
                      <motion.div
                        className="absolute inset-0 bg-green-500/20 rounded-full blur-xl"
                        animate={{
                          scale: [1, 1.5, 1],
                          opacity: [0.5, 0.8, 0.5],
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                      />
                      <CheckCircle className="w-20 h-20 text-green-500 relative" />
                    </div>
                  </motion.div>

                  {/* Title */}
                  <motion.h2
                    className="text-3xl font-bold text-center text-[#043915] mb-2"
                    variants={detailVariants}
                  >
                    Booking Confirmed!
                  </motion.h2>

                  <motion.p
                    className="text-center text-gray-600 mb-6"
                    variants={detailVariants}
                  >
                    Your consultation has been successfully scheduled
                  </motion.p>

                  {/* Details */}
                  <motion.div
                    className="bg-gradient-to-br from-[#f3faef] to-[#d3e6dd] rounded-xl p-6 space-y-4 mb-6"
                    variants={detailVariants}
                  >
                    <motion.div
                      className="flex items-center gap-3"
                      whileHover={{ x: 5 }}
                      transition={{ duration: 0.2 }}
                    >
                      <div className="bg-white p-2 rounded-lg shadow-sm">
                        <User className="w-5 h-5 text-[#043915]" />
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 font-medium">
                          Name
                        </p>
                        <p className="text-[#043915] font-semibold">
                          {consultationData.name}
                        </p>
                      </div>
                    </motion.div>

                    <motion.div
                      className="flex items-center gap-3"
                      whileHover={{ x: 5 }}
                      transition={{ duration: 0.2 }}
                    >
                      <div className="bg-white p-2 rounded-lg shadow-sm">
                        <Mail className="w-5 h-5 text-[#043915]" />
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 font-medium">
                          Email
                        </p>
                        <p className="text-[#043915] font-semibold">
                          {consultationData.email}
                        </p>
                      </div>
                    </motion.div>

                    <motion.div
                      className="flex items-center gap-3"
                      whileHover={{ x: 5 }}
                      transition={{ duration: 0.2 }}
                    >
                      <div className="bg-white p-2 rounded-lg shadow-sm">
                        <Calendar className="w-5 h-5 text-[#043915]" />
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 font-medium">
                          Response Time
                        </p>
                        <p className="text-[#043915] font-semibold">
                          Within 24 hours
                        </p>
                      </div>
                    </motion.div>
                  </motion.div>

                  {/* Action button */}
                  <motion.button
                    onClick={closeConfirmation}
                    className="w-full bg-[#043915] hover:bg-[#046b21] text-white py-3 rounded-lg font-semibold relative overflow-hidden"
                    variants={detailVariants}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-[#046b21] to-[#043915]"
                      initial={{ x: "-100%" }}
                      whileHover={{ x: 0 }}
                      transition={{ duration: 0.3 }}
                    />
                    <span className="relative">Got it!</span>
                  </motion.button>

                  <motion.p
                    className="text-center text-xs text-gray-500 mt-4"
                    variants={detailVariants}
                    animate={{
                      opacity: [0.6, 1, 0.6],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  >
                    Check your email for confirmation details
                  </motion.p>
                </motion.div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>
      <Footer />
    </div>
  );
};

export default ConsultationForm;
