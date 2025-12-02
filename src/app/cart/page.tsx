"use client";

import { motion } from "framer-motion";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Button from "@/components/ui/Button";
import { useCartStore } from "@/store/cartStore";
import { Trash2, Plus, Minus } from "lucide-react";
import Link from "next/link";
import { cn } from "@/utils/cn";

export default function CartPage() {
  const items = useCartStore((state) => state.items);
  const totalPrice = useCartStore((state) => state.totalPrice);
  const removeItem = useCartStore((state) => state.removeItem);
  const updateItem = useCartStore((state) => state.updateItem);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0 },
  };

  return (
    <div className="min-h-screen bg-primary-dark">
      <Header />

      <div className="pt-24 pb-20">
        <div className="max-w-6xl mx-auto px-4">
          <motion.h1
            className="text-4xl md:text-5xl font-black mb-8 gradient-text"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            Shopping Cart
          </motion.h1>

          {items.length === 0 ? (
            <motion.div
              className="glass-lg glass-lg rounded-2xl p-12 text-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <div className="text-6xl mb-4">🛒</div>
              <h2 className="text-2xl font-bold mb-4 text-primary-cyan">
                Your cart is empty
              </h2>
              <p className="text-gray-400 mb-8">
                Start creating your custom design to add items to your cart
              </p>
              <Link href="/customizer">
                <Button variant="primary" size="lg">
                  Start Customizing
                </Button>
              </Link>
            </motion.div>
          ) : (
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Cart Items */}
              <div className="lg:col-span-2">
                <motion.div
                  className="space-y-4"
                  variants={containerVariants}
                  initial="hidden"
                  animate="visible"
                >
                  {items.map((item) => (
                    <motion.div
                      key={item.id}
                      className="glass-lg rounded-lg p-6 flex gap-4 group hover:border-primary-cyan transition-all duration-300"
                      variants={itemVariants}
                    >
                      {/* Product Preview */}
                      <div className="w-24 h-24 bg-gradient-to-br from-primary-cyan to-primary-pink rounded-lg flex items-center justify-center text-white text-3xl">
                        {item.product.type === "jersey" ? "👕" : "🎽"}
                      </div>

                      {/* Product Info */}
                      <div className="flex-1">
                        <h3 className="font-bold text-lg mb-1">
                          {item.product.name}
                        </h3>
                        <p className="text-sm text-gray-400 mb-2">
                          Size: {item.size}
                        </p>
                        <p className="text-primary-cyan font-semibold">
                          ${item.price.toFixed(2)}
                        </p>
                      </div>

                      {/* Quantity Controls */}
                      <div className="flex items-center gap-2 bg-glass rounded-lg px-3 py-2">
                        <button
                          onClick={() =>
                            updateItem(item.id, {
                              quantity: Math.max(1, item.quantity - 1),
                            })
                          }
                          className="p-1 hover:text-primary-cyan transition"
                        >
                          <Minus size={16} />
                        </button>
                        <span className="w-8 text-center font-semibold">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() =>
                            updateItem(item.id, {
                              quantity: item.quantity + 1,
                            })
                          }
                          className="p-1 hover:text-primary-cyan transition"
                        >
                          <Plus size={16} />
                        </button>
                      </div>

                      {/* Delete Button */}
                      <button
                        onClick={() => removeItem(item.id)}
                        className="p-2 hover:bg-glass-dark rounded-lg transition text-gray-400 hover:text-primary-pink"
                      >
                        <Trash2 size={20} />
                      </button>
                    </motion.div>
                  ))}
                </motion.div>
              </div>

              {/* Order Summary */}
              <motion.div
                className="lg:col-span-1"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <div className="glass-lg rounded-lg p-6 sticky top-24">
                  <h2 className="text-xl font-bold mb-6 text-primary-cyan">
                    Order Summary
                  </h2>

                  <div className="space-y-3 mb-6 pb-6 border-b border-glass">
                    <div className="flex justify-between text-sm">
                      <span>Subtotal:</span>
                      <span>${totalPrice.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Shipping:</span>
                      <span className="text-primary-green">FREE</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Tax:</span>
                      <span>${(totalPrice * 0.1).toFixed(2)}</span>
                    </div>
                  </div>

                  <div className="flex justify-between mb-6">
                    <span className="font-bold">Total:</span>
                    <span className="text-2xl font-bold gradient-text">
                      ${(totalPrice * 1.1).toFixed(2)}
                    </span>
                  </div>

                  <Link href="/checkout" className="w-full block">
                    <Button variant="primary" size="lg" className="w-full">
                      Proceed to Checkout
                    </Button>
                  </Link>

                  <Link href="/customizer" className="w-full block mt-3">
                    <Button variant="secondary" size="md" className="w-full">
                      Continue Customizing
                    </Button>
                  </Link>
                </div>
              </motion.div>
            </div>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
}
