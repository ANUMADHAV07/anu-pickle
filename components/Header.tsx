"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useState, useEffect } from "react";
import { Search, ShoppingCart, User, Menu, X } from "lucide-react";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { scrollY } = useScroll();
  const headerOpacity = useTransform(scrollY, [0, 100], [1, 0.95]);
  const headerScale = useTransform(scrollY, [0, 100], [1, 0.98]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    "Mango Pickles",
    "Lemon Pickles",
    "Mixed Pickles",
    "Spice Blends",
    "Gift Combos",
  ];

  return (
    <>
      <motion.div
        className="fixed top-0 w-full bg-primary-red text-white text-sm py-2 z-50"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <div className="container mx-auto px-4 text-center">
          Free delivery over ₹499 | Authentic homemade pickles with vibrant
          flavors 🥭🍋
        </div>
      </motion.div>

      <motion.header
        style={{ opacity: headerOpacity, scale: headerScale }}
        className={`fixed top-8 w-full z-40 transition-all duration-300 ${
          isScrolled ? "bg-white/95 backdrop-blur-md shadow-lg" : "bg-white"
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <motion.div
              className="flex items-center space-x-3"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="w-10 h-10 bg-gradient-to-br from-primary-red to-mango-yellow rounded-lg flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-xl">VP</span>
              </div>
              <div className="flex flex-col">
                <span className="font-display font-bold text-xl text-text-primary">
                  Anu's Food
                </span>
                <span className="text-xs text-text-secondary font-medium -mt-1"></span>
              </div>
            </motion.div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-6">
              {navItems.map((item, index) => (
                <motion.a
                  key={item}
                  href={`#${item.toLowerCase().replace(/\s+/g, "-")}`}
                  className="text-text-primary hover:text-primary-red transition-colors duration-200 font-medium text-sm"
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 + 0.5 }}
                  whileHover={{ y: -2 }}
                >
                  {item}
                </motion.a>
              ))}
            </nav>

            {/* Search Bar */}
            <motion.div
              className="hidden md:flex items-center bg-gradient-to-r from-yellow-50 to-green-50 rounded-full px-4 py-2 w-64 border border-yellow-200"
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: 256, opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.5 }}
            >
              <Search className="w-4 h-4 text-mango-yellow mr-2" />
              <input
                type="text"
                placeholder="Search mango, lemon pickles..."
                className="bg-transparent outline-none flex-1 text-sm placeholder-text-secondary"
              />
            </motion.div>

            {/* Action Icons */}
            <div className="flex items-center space-x-4">
              <motion.button
                className="p-2 hover:bg-gradient-to-br hover:from-yellow-50 hover:to-red-50 rounded-full transition-all duration-200"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <User className="w-5 h-5 text-text-primary" />
              </motion.button>

              <motion.button
                className="p-2 hover:bg-gradient-to-br hover:from-yellow-50 hover:to-red-50 rounded-full transition-all duration-200 relative"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <ShoppingCart className="w-5 h-5 text-text-primary" />
                <motion.span
                  className="absolute -top-1 -right-1 bg-gradient-to-r from-primary-red to-mango-yellow text-white text-xs rounded-full w-5 h-5 flex items-center justify-center shadow-lg"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.8, type: "spring" }}
                >
                  2
                </motion.span>
              </motion.button>

              {/* Mobile Menu Button */}
              <motion.button
                className="lg:hidden p-2"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                {isMobileMenuOpen ? (
                  <X className="w-5 h-5" />
                ) : (
                  <Menu className="w-5 h-5" />
                )}
              </motion.button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <motion.div
          className={`lg:hidden bg-gradient-to-br from-white to-yellow-50 border-t ${
            isMobileMenuOpen ? "block" : "hidden"
          }`}
          initial={{ height: 0, opacity: 0 }}
          animate={{
            height: isMobileMenuOpen ? "auto" : 0,
            opacity: isMobileMenuOpen ? 1 : 0,
          }}
          transition={{ duration: 0.3 }}
        >
          <div className="container mx-auto px-4 py-4 space-y-4">
            {navItems.map((item) => (
              <motion.a
                key={item}
                href={`#${item.toLowerCase().replace(/\s+/g, "-")}`}
                className="block text-text-primary hover:text-primary-red transition-colors font-medium"
                onClick={() => setIsMobileMenuOpen(false)}
                whileHover={{ x: 10 }}
              >
                {item}
              </motion.a>
            ))}
          </div>
        </motion.div>
      </motion.header>
    </>
  );
};

export default Header;
