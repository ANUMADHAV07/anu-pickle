"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { fadeInUp, slideInLeft } from "../lib/animation";

const Hero = () => {
  const [confettiPositions, setConfettiPositions] = useState<
    Array<{ top: string; left: string }>
  >([]);
  const confettiCount = 10; // Further reduced for performance

  // Generate random positions only on client side to avoid hydration mismatch
  useEffect(() => {
    const positions = Array.from({ length: confettiCount }, () => ({
      top: `${Math.random() * 100}%`,
      left: `${Math.random() * 100}%`,
    }));
    setConfettiPositions(positions);
  }, []);

  return (
    <section className="min-h-screen bg-gradient-to-br from-red-900 via-red-800 to-red-700 relative overflow-hidden pt-32">
      {/* Simplified Background Elements */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute top-20 right-10 w-96 h-96 bg-gradient-to-br from-red-600/30 to-orange-500/20 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            x: [0, 20, 0],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-20 left-10 w-80 h-80 bg-gradient-to-br from-yellow-500/20 to-orange-600/30 rounded-full blur-2xl"
          animate={{
            scale: [1.1, 0.9, 1.1],
            y: [0, 20, 0],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute top-1/2 left-1/3 w-64 h-64 bg-gradient-to-r from-green-500/20 to-yellow-500/20 rounded-full blur-3xl"
          animate={{
            scale: [0.9, 1.3, 0.9],
            rotate: [0, 90, 0],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      </div>

      {/* Simplified Floating Confetti */}
      {confettiPositions.map((position, index) => (
        <motion.div
          key={`confetti-${index}`}
          className={`absolute w-3 h-3 rounded-full ${
            index % 3 === 0
              ? "bg-yellow-400"
              : index % 3 === 1
              ? "bg-orange-400"
              : "bg-green-400"
          }`}
          style={{
            top: position.top,
            left: position.left,
          }}
          animate={{
            y: [0, -20, 0],
            opacity: [0.7, 1, 0.7],
          }}
          transition={{
            delay: index * 0.1,
            duration: 1.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}

      <div className="container mx-auto px-4 h-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[calc(100vh-8rem)]">
          {/* Left Content */}
          <motion.div
            className="space-y-8"
            variants={slideInLeft}
            initial="initial"
            animate="animate"
          >
            <motion.div variants={fadeInUp}>
              <motion.span
                className="inline-block bg-gradient-to-r from-yellow-400 to-orange-400 text-red-900 px-6 py-3 rounded-full text-sm font-bold mb-6 shadow-lg"
                animate={{
                  scale: [1, 1.05, 1],
                }}
                transition={{
                  duration: 1,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                🥭 India&apos;s Most Vibrant Pickle Brand 🍋
              </motion.span>

              <h1 className="font-display font-bold text-h1-mobile lg:text-h1-desktop leading-tight text-white">
                <motion.span
                  className="inline-block text-yellow-300"
                  animate={{
                    scale: [1, 1.03, 1],
                  }}
                  transition={{
                    duration: 1,
                    delay: 0.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                >
                  Pickle
                </motion.span>{" "}
                <motion.span
                  className="text-orange-300 inline-block"
                  animate={{
                    y: [0, -5, 0],
                  }}
                  transition={{
                    duration: 1,
                    delay: 1,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                >
                  perfection
                </motion.span>{" "}
                <motion.span
                  className="inline-block text-green-300"
                  animate={{
                    scale: [1, 1.03, 1],
                  }}
                  transition={{
                    duration: 1,
                    delay: 1.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                >
                  delivered.
                </motion.span>
              </h1>
            </motion.div>

            <motion.p
              className="text-lg text-gray-200 leading-relaxed max-w-md font-medium"
              variants={fadeInUp}
            >
              <span className="text-yellow-300 font-bold">
                Handcrafted mango & lemon pickles
              </span>{" "}
              with authentic spices, traditional recipes, and explosive flavors
              that bring joy to every meal. Experience the vibrant taste of
              India! 🌶️✨
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row gap-4"
              variants={fadeInUp}
            >
              <motion.button
                className="bg-gradient-to-r from-yellow-400 to-orange-400 text-red-900 font-bold py-4 px-8 rounded-2xl shadow-2xl"
                whileHover={{
                  scale: 1.05,
                  boxShadow: "0 20px 40px rgba(255, 193, 7, 0.4)",
                }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <div className="flex items-center space-x-2">
                  <span>Shop Pickles Now</span>
                  <motion.span
                    animate={{ x: [0, 5, 0] }}
                    transition={{ duration: 1, repeat: Infinity }}
                  >
                    🛒
                  </motion.span>
                </div>
              </motion.button>

              <motion.button
                className="bg-transparent border-2 border-yellow-300 text-yellow-300 font-bold py-4 px-8 rounded-2xl shadow-lg hover:bg-yellow-300 hover:text-red-900 transition-all duration-300"
                whileHover={{
                  scale: 1.05,
                }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                Taste Combos 🥭🍋
              </motion.button>
            </motion.div>

            <motion.div
              className="flex items-center space-x-8 pt-8"
              variants={fadeInUp}
            >
              <motion.div
                animate={{ y: [0, -3, 0] }}
                transition={{ duration: 1, repeat: Infinity, delay: 0 }}
              >
                <div className="text-3xl font-bold text-yellow-300">25K+</div>
                <div className="text-sm text-gray-300 font-medium">
                  Pickle Lovers 🥭
                </div>
              </motion.div>
              <motion.div
                animate={{ y: [0, -3, 0] }}
                transition={{ duration: 1, repeat: Infinity, delay: 0.5 }}
              >
                <div className="text-3xl font-bold text-orange-300">50+</div>
                <div className="text-sm text-gray-300 font-medium">
                  Varieties 🍋
                </div>
              </motion.div>
              <motion.div
                animate={{ y: [0, -3, 0] }}
                transition={{ duration: 1, repeat: Infinity, delay: 1 }}
              >
                <div className="text-3xl font-bold text-green-300">4.8★</div>
                <div className="text-sm text-gray-300 font-medium">
                  Taste Rating ⭐
                </div>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Right Content - Simplified Product Showcase */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            <motion.div
              className="relative z-10"
              animate={{
                y: [0, -10, 0],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              {/* Main Product */}
              <motion.div
                className="w-80 h-80 bg-gradient-to-br from-white via-yellow-50 to-orange-50 rounded-3xl shadow-2xl mx-auto relative overflow-hidden border-4 border-yellow-400"
                whileHover={{
                  scale: 1.05,
                  rotateY: 10,
                }}
                transition={{ type: "spring", stiffness: 200 }}
              >
                <div className="absolute inset-4 bg-gradient-to-br from-red-500/10 via-yellow-500/10 to-green-500/10 rounded-2xl" />
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                  <motion.div
                    className="w-48 h-48 bg-gradient-to-br from-red-500 via-orange-500 to-yellow-500 rounded-3xl flex items-center justify-center shadow-xl"
                    animate={{
                      rotate: [0, 360],
                    }}
                    transition={{
                      duration: 10,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                  >
                    <motion.span
                      className="text-6xl"
                      animate={{
                        scale: [1, 1.1, 1],
                      }}
                      transition={{
                        duration: 1.5,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    >
                      🥒
                    </motion.span>
                  </motion.div>
                </div>

                {/* Simplified Floating Elements */}
                <motion.div
                  className="absolute top-4 right-4 w-16 h-16 bg-gradient-to-br from-yellow-400 to-orange-400 rounded-full flex items-center justify-center text-2xl shadow-lg"
                  animate={{
                    rotate: [0, 360],
                    scale: [1, 1.1, 1],
                  }}
                  transition={{
                    rotate: { duration: 3, repeat: Infinity, ease: "linear" },
                    scale: { duration: 1, repeat: Infinity, ease: "easeInOut" },
                  }}
                >
                  🌶️
                </motion.div>

                <motion.div
                  className="absolute bottom-4 left-4 w-12 h-12 bg-gradient-to-r from-green-400 to-green-500 rounded-full shadow-lg"
                  animate={{
                    y: [-5, 5, -5],
                    scale: [1, 1.1, 1],
                  }}
                  transition={{
                    duration: 1,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
              </motion.div>

              {/* Simplified Floating Product Cards */}
              <motion.div
                className="absolute -top-6 -left-6 w-28 h-28 bg-white rounded-2xl shadow-2xl border-2 border-yellow-400 flex items-center justify-center"
                animate={{
                  y: [0, -10, 0],
                  rotate: [0, 5, 0],
                }}
                transition={{ duration: 1.5, repeat: Infinity, delay: 0.5 }}
              >
                <span className="text-3xl">🥭</span>
              </motion.div>

              <motion.div
                className="absolute -bottom-6 -right-6 w-28 h-28 bg-white rounded-2xl shadow-2xl border-2 border-green-400 flex items-center justify-center"
                animate={{
                  y: [0, 10, 0],
                  rotate: [0, -5, 0],
                }}
                transition={{ duration: 1.5, repeat: Infinity, delay: 1 }}
              >
                <span className="text-3xl">🍋</span>
              </motion.div>

              <motion.div
                className="absolute top-12 -right-10 w-24 h-24 bg-white rounded-2xl shadow-2xl border-2 border-orange-400 flex items-center justify-center"
                animate={{
                  x: [0, 10, 0],
                  scale: [1, 1.05, 1],
                }}
                transition={{ duration: 1.2, repeat: Infinity, delay: 1.5 }}
              >
                <span className="text-2xl">🌶️</span>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Simplified Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        <div className="w-8 h-12 border-2 border-yellow-300 rounded-full flex justify-center shadow-lg bg-white/10">
          <motion.div
            className="w-2 h-4 bg-yellow-300 rounded-full mt-2"
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
