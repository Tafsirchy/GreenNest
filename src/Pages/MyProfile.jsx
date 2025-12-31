import React, { useContext, useState } from "react";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import { AuthContext } from "../Provider/AuthProvider";
import Loading from "../Components/Loading";
import { Edit3, Mail, UserRound, Check, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import img from "../assets/img.webp";

const MyProfile = () => {
  const { user, setUser, updateUser } = useContext(AuthContext);
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleOpenForm = () => {
    if (!user) return;
    setIsOpen(!isOpen);
  };

  const handleUpdateForm = async (e) => {
    e.preventDefault();
    if (!user) return;

    setLoading(true);

    try {
      const name = e.target.name.value;
      const photo = e.target.photo.value;

      await updateUser({
        displayName: name,
        photoURL: photo,
      });

      setUser({ ...user, displayName: name, photoURL: photo });
      setIsOpen(false);
    } catch (error) {
      console.error("Profile update failed:", error);
    } finally {
      setLoading(false);
    }
  };


  const containerVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  const avatarVariants = {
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

  const formVariants = {
    hidden: {
      opacity: 0,
      height: 0,
      transition: { duration: 0.3 },
    },
    visible: {
      opacity: 1,
      height: "auto",
      transition: {
        duration: 0.4,
        ease: "easeOut",
      },
    },
  };

  return (
    <div>
      <Navbar />

      <main className="min-h-screen py-16 bg-gray-100 relative overflow-hidden">
        {/* Decorative background elements */}
        <motion.div
          className="absolute top-10 right-10 w-32 h-32 bg-green-200/30 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-20 left-10 w-40 h-40 bg-green-300/20 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1,
          }}
        />

        <div className="max-w-2xl mx-auto relative z-10 px-4">
          <motion.div
            className="card p-10 bg-white shadow-xl rounded-3xl relative overflow-hidden"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            whileHover={{
              boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.15)",
              transition: { duration: 0.3 },
            }}
          >
            {/* Decorative corner elements */}
            <motion.div
              className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-green-100 to-transparent rounded-bl-full"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.5 }}
            />
            <motion.div
              className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-green-50 to-transparent rounded-tr-full"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.5 }}
            />

            {/* Avatar */}
            <motion.div className="flex justify-center" variants={itemVariants}>
              <motion.div
                className="avatar relative"
                variants={avatarVariants}
                whileHover={{
                  scale: 1.05,
                  transition: { duration: 0.3 },
                }}
              >
                <div className="w-36 h-36 rounded-full ring ring-green-700 ring-offset-2 shadow-lg overflow-hidden">
                  <motion.img
                    className="w-full h-full object-cover"
                    src={user?.photoURL || img}
                    alt="User"
                    initial={{ scale: 1.2, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.6 }}
                  />
                </div>
                {/* Animated ring pulse */}
                <motion.div
                  className="absolute inset-0 rounded-full border-4 border-green-400"
                  animate={{
                    scale: [1, 1.1, 1],
                    opacity: [0.5, 0, 0.5],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
              </motion.div>
            </motion.div>

            {/* User Info */}
            <motion.div className="text-center mt-5" variants={itemVariants}>
              <motion.h1
                className="text-3xl font-bold text-green-900 flex justify-center items-center gap-2"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3, duration: 0.5 }}
              >
                <motion.div
                  animate={{
                    rotate: [0, 10, -10, 0],
                    scale: [1, 1.1, 1],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                >
                  <UserRound size={28} />
                </motion.div>
                {user?.displayName || "Guest User"}
              </motion.h1>

              <motion.p
                className="text-gray-600 mt-2 flex justify-center items-center gap-2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4, duration: 0.5 }}
              >
                <motion.div
                  animate={{
                    y: [0, -3, 0],
                  }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 0.5,
                  }}
                >
                  <Mail size={18} />
                </motion.div>
                {user?.email || "Not logged in"}
              </motion.p>

              <motion.button
                onClick={handleOpenForm}
                disabled={!user}
                className={`btn mt-6 px-6 font-semibold mx-auto flex items-center gap-2 ${
                  user
                    ? "bg-green-900 hover:bg-green-700 text-white"
                    : "bg-gray-300 cursor-not-allowed"
                }`}
                variants={itemVariants}
                whileHover={
                  user
                    ? {
                        scale: 1.05,
                        boxShadow: "0 10px 20px rgba(20, 83, 45, 0.3)",
                      }
                    : {}
                }
                whileTap={user ? { scale: 0.95 } : {}}
                transition={{ duration: 0.2 }}
              >
                <motion.div
                  animate={isOpen ? { rotate: 180 } : { rotate: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  {isOpen ? <X size={18} /> : <Edit3 size={18} />}
                </motion.div>
                {isOpen ? "Cancel" : "Update Profile"}
              </motion.button>
            </motion.div>

            {/* Edit Form */}
            <AnimatePresence>
              {isOpen && user && (
                <motion.div
                  variants={formVariants}
                  initial="hidden"
                  animate="visible"
                  exit="hidden"
                  className="overflow-hidden"
                >
                  {loading ? (
                    <div className="mt-4">
                      <Loading />
                    </div>
                  ) : (
                    <form
                      onSubmit={handleUpdateForm}
                      className="mt-6 bg-gradient-to-br from-gray-50 to-green-50/30 p-6 rounded-xl space-y-4 border border-green-100"
                    >
                      <motion.h2
                        className="text-xl font-semibold text-green-900 text-center flex items-center justify-center gap-2"
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                      >
                        <Check size={20} className="text-green-600" />
                        Edit Information
                      </motion.h2>

                      <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                      >
                        <label className="font-medium text-green-900 block mb-2">
                          Name
                        </label>
                        <motion.input
                          defaultValue={user?.displayName}
                          name="name"
                          type="text"
                          className="input input-bordered w-full focus:ring-2 focus:ring-green-500 transition-all"
                          required
                          whileFocus={{ scale: 1.01 }}
                          transition={{ duration: 0.2 }}
                        />
                      </motion.div>

                      <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3 }}
                      >
                        <label className="font-medium text-green-900 block mb-2">
                          Photo URL
                        </label>
                        <motion.input
                          defaultValue={user?.photoURL}
                          name="photo"
                          type="text"
                          className="input input-bordered w-full focus:ring-2 focus:ring-green-500 transition-all"
                          required
                          whileFocus={{ scale: 1.01 }}
                          transition={{ duration: 0.2 }}
                        />
                      </motion.div>

                      <motion.button
                        type="submit"
                        className="btn bg-green-900 hover:bg-green-700 text-white w-full relative overflow-hidden"
                        // onClick={handleUpdateForm}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                        whileHover={{
                          scale: 1.02,
                          boxShadow: "0 10px 20px rgba(20, 83, 45, 0.3)",
                        }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <motion.span
                          className="relative z-10 flex items-center justify-center gap-2"
                          animate={{
                            y: [0, -2, 0],
                          }}
                          transition={{
                            duration: 1.5,
                            repeat: Infinity,
                            ease: "easeInOut",
                          }}
                        >
                          <Check size={18} />
                          Save Changes
                        </motion.span>
                        <motion.div
                          className="absolute inset-0 bg-gradient-to-r from-green-700 to-green-900"
                          initial={{ x: "-100%" }}
                          whileHover={{ x: 0 }}
                          transition={{ duration: 0.3 }}
                        />
                      </motion.button>
                    </form>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default MyProfile;
