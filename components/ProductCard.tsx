"use client";

import { motion } from "framer-motion";
import { ShoppingCart, Heart, Star } from "lucide-react";
import { useState } from "react";

interface ProductCardProps {
  product: {
    id: string;
    name: string;
    price: number;
    originalPrice?: number;
    rating: number;
    reviews: number;
    image: string;
    badge?: string;
  };
  index: number;
}

const ProductCard = ({ product, index }: ProductCardProps) => {
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [isAdding, setIsAdding] = useState(false);

  const handleAddToCart = async () => {
    setIsAdding(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setIsAdding(false);
  };

  return (
    <motion.div
      className="product-card group cursor-pointer relative"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.6 }}
      whileHover={{ y: -8, transition: { duration: 0.2 } }}
    >
      {/* Badge */}
      {product.badge && (
        <motion.div
          className="absolute top-3 left-3 bg-accent-yellow text-text-primary px-2 py-1 rounded-lg text-xs font-semibold z-10"
          initial={{ scale: 0, rotate: -10 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ delay: index * 0.1 + 0.3, type: "spring" }}
        >
          {product.badge}
        </motion.div>
      )}

      {/* Wishlist Button */}
      <motion.button
        className="absolute top-3 right-3 p-2 bg-white/80 backdrop-blur-sm rounded-full z-10 opacity-0 group-hover:opacity-100 transition-opacity"
        onClick={(e) => {
          e.stopPropagation();
          setIsWishlisted(!isWishlisted);
        }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        <Heart
          className={`w-4 h-4 transition-colors ${
            isWishlisted ? "fill-primary-red text-primary-red" : "text-gray-600"
          }`}
        />
      </motion.button>

      {/* Product Image */}
      <div className="relative h-48 bg-gray-50 overflow-hidden">
        <motion.div
          className="w-full h-full bg-gradient-to-br from-primary-red/10 to-accent-yellow/10 flex items-center justify-center text-6xl"
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.3 }}
        >
          {product.image}
        </motion.div>
      </div>

      {/* Product Info */}
      <div className="p-4 space-y-3">
        <h3 className="font-medium text-text-primary line-clamp-2 group-hover:text-primary-red transition-colors">
          {product.name}
        </h3>

        {/* Rating */}
        <div className="flex items-center space-x-2">
          <div className="flex items-center space-x-1">
            <Star className="w-4 h-4 fill-accent-yellow text-accent-yellow" />
            <span className="text-sm font-medium">{product.rating}</span>
          </div>
          <span className="text-xs text-text-secondary">
            ({product.reviews} reviews)
          </span>
        </div>

        {/* Price */}
        <div className="flex items-center space-x-2">
          <span className="text-lg font-semibold text-text-primary">
            ₹{product.price}
          </span>
          {product.originalPrice && (
            <span className="text-sm text-text-secondary line-through">
              ₹{product.originalPrice}
            </span>
          )}
        </div>

        {/* Add to Cart Button */}
        <motion.button
          className="w-full btn-primary flex items-center justify-center space-x-2"
          onClick={handleAddToCart}
          disabled={isAdding}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          {isAdding ? (
            <motion.div
              className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            />
          ) : (
            <>
              <ShoppingCart className="w-4 h-4" />
              <span>Add to Cart</span>
            </>
          )}
        </motion.button>
      </div>
    </motion.div>
  );
};

export default ProductCard;
