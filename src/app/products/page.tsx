"use client";

import { motion } from "framer-motion";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Button from "@/components/ui/Button";
import Link from "next/link";

const products = [
  {
    id: 1,
    name: "Premium Jersey",
    type: "jersey",
    price: 79.99,
    emoji: "👕",
    description: "Pro-grade performance jersey with custom printing",
  },
  {
    id: 2,
    name: "Classic Hoodie",
    type: "hoodie",
    price: 89.99,
    emoji: "🧥",
    description: "Comfortable hoodie perfect for casual customization",
  },
  {
    id: 3,
    name: "T-Shirt",
    type: "tshirt",
    price: 39.99,
    emoji: "👕",
    description: "Versatile t-shirt in multiple colors",
  },
  {
    id: 4,
    name: "Shorts",
    type: "shorts",
    price: 59.99,
    emoji: "🩳",
    description: "Sports shorts with custom branding",
  },
  {
    id: 5,
    name: "Athletic Shoes",
    type: "shoes",
    price: 129.99,
    emoji: "👟",
    description: "Premium athletic shoes with design surface",
  },
  {
    id: 6,
    name: "Team Cap",
    type: "cap",
    price: 29.99,
    emoji: "🧢",
    description: "Classic cap with embroidery options",
  },
  {
    id: 7,
    name: "Jacket",
    type: "jacket",
    price: 119.99,
    emoji: "🧥",
    description: "Waterproof performance jacket",
  },
  {
    id: 8,
    name: "Tracksuit",
    type: "tracksuit",
    price: 159.99,
    emoji: "👟",
    description: "Complete tracksuit set for maximum customization",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export default function ProductsPage() {
  return (
    <div className="min-h-screen bg-primary-dark">
      <Header />

      <div className="pt-24 pb-20">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div className="mb-12">
            <h1 className="text-5xl md:text-6xl font-black mb-4 gradient-text">
              Our Collections
            </h1>
            <p className="text-xl text-gray-300">
              Choose from our premium merchandise selection and create your
              custom design
            </p>
          </motion.div>

          <motion.div
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {products.map((product) => (
              <motion.div
                key={product.id}
                className="glass-lg rounded-xl overflow-hidden group cursor-pointer hover:border-primary-cyan transition-all"
                variants={itemVariants}
                whileHover={{ y: -10 }}
              >
                {/* Product Image Area */}
                <div className="aspect-square bg-gradient-to-br from-primary-cyan/10 to-primary-pink/10 flex items-center justify-center text-6xl group-hover:scale-110 transition-transform">
                  {product.emoji}
                </div>

                {/* Product Info */}
                <div className="p-6">
                  <h3 className="font-bold text-lg mb-2 text-primary-cyan">
                    {product.name}
                  </h3>
                  <p className="text-sm text-gray-400 mb-4">
                    {product.description}
                  </p>

                  <div className="flex items-center justify-between mb-4">
                    <span className="text-2xl font-black gradient-text">
                      ${product.price}
                    </span>
                    <span className="text-xs bg-primary-purple px-3 py-1 rounded-full text-white">
                      {product.type}
                    </span>
                  </div>

                  <Link href="/customizer">
                    <Button
                      variant="primary"
                      size="md"
                      className="w-full text-sm"
                    >
                      Customize
                    </Button>
                  </Link>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
