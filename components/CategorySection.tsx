"use client";

import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "../lib/animation";

const CategorySection = () => {
  const categories = [
    { name: "Chips & Crisps", icon: "🥔", count: "200+ items" },
    { name: "Cookies & Biscuits", icon: "🍪", count: "150+ items" },
    { name: "Namkeen", icon: "🥨", count: "100+ items" },
    { name: "Chocolates", icon: "🍫", count: "80+ items" },
    { name: "Healthy Snacks", icon: "🥗", count: "120+ items" },
    { name: "Beverages", icon: "🥤", count: "90+ items" },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-16"
          variants={fadeInUp}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          <h2 className="font-display font-semibold text-h2-mobile lg:text-h2-desktop text-text-primary mb-4">
            Shop by Category
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            Explore our wide range of delicious snacks, carefully curated for
            every craving
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6"
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          {categories.map((category, i) => (
            <motion.div
              key={i}
              className="group cursor-pointer"
              variants={fadeInUp}
              whileHover={{ scale: 1.05, y: -5 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-6 text-center hover:shadow-lg transition-all duration-300 hover:bg-gradient-to-br hover:from-primary-red/5 hover:to-accent-yellow/5">
                <motion.div
                  className="text-4xl mb-4"
                  whileHover={{ rotateY: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  {category.icon}
                </motion.div>
                <h3 className="font-medium text-text-primary mb-2 group-hover:text-primary-red transition-colors">
                  {category.name}
                </h3>
                <p className="text-sm text-text-secondary">{category.count}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default CategorySection;
