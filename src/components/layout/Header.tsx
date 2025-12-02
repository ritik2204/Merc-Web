"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ShoppingCart, Search, Menu, X } from "lucide-react";
import { motion } from "framer-motion";
import { useCartStore } from "@/store/cartStore";
import { cn } from "@/utils/cn";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const cartItems = useCartStore((state) => state.totalItems);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <motion.header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          isScrolled
            ? "glass glass-lg backdrop-blur-lg shadow-glass-md"
            : "bg-transparent"
        )}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <motion.div
              className="w-10 h-10 bg-gradient-to-br from-primary-cyan to-primary-pink rounded-lg flex items-center justify-center font-bold text-lg glow-cyan"
              whileHover={{ scale: 1.05, rotate: 5 }}
              whileTap={{ scale: 0.95 }}
            >
              L
            </motion.div>
            <span className="hidden sm:inline font-bold text-xl gradient-text">
              LEGEND
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link
              href="/products"
              className="text-sm font-medium hover:text-primary-cyan transition-colors duration-200"
            >
              Products
            </Link>
            <Link
              href="/gallery"
              className="text-sm font-medium hover:text-primary-cyan transition-colors duration-200"
            >
              Gallery
            </Link>
            <Link
              href="/how-it-works"
              className="text-sm font-medium hover:text-primary-cyan transition-colors duration-200"
            >
              How It Works
            </Link>
            <Link
              href="/about"
              className="text-sm font-medium hover:text-primary-cyan transition-colors duration-200"
            >
              About
            </Link>
          </nav>

          {/* Right Section */}
          <div className="flex items-center gap-4">
            <button className="hidden sm:flex p-2 hover:bg-glass rounded-lg transition-colors">
              <Search size={20} className="text-primary-cyan" />
            </button>

            {/* Cart Button */}
            <Link href="/cart">
              <motion.button
                className="relative p-2 hover:bg-glass rounded-lg transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <ShoppingCart size={20} className="text-primary-cyan" />
                {cartItems > 0 && (
                  <motion.span
                    className="absolute -top-1 -right-1 bg-primary-pink text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold glow-pink"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                  >
                    {cartItems}
                  </motion.span>
                )}
              </motion.button>
            </Link>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 hover:bg-glass rounded-lg transition-colors"
            >
              {isMobileMenuOpen ? (
                <X size={20} />
              ) : (
                <Menu size={20} />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <motion.nav
            className="md:hidden bg-glass-dark border-t border-glass backdrop-blur-lg"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="px-4 py-4 space-y-2">
              <Link
                href="/products"
                className="block px-4 py-2 text-sm font-medium hover:text-primary-cyan hover:bg-glass rounded-lg transition-colors"
              >
                Products
              </Link>
              <Link
                href="/gallery"
                className="block px-4 py-2 text-sm font-medium hover:text-primary-cyan hover:bg-glass rounded-lg transition-colors"
              >
                Gallery
              </Link>
              <Link
                href="/how-it-works"
                className="block px-4 py-2 text-sm font-medium hover:text-primary-cyan hover:bg-glass rounded-lg transition-colors"
              >
                How It Works
              </Link>
              <Link
                href="/about"
                className="block px-4 py-2 text-sm font-medium hover:text-primary-cyan hover:bg-glass rounded-lg transition-colors"
              >
                About
              </Link>
            </div>
          </motion.nav>
        )}
      </motion.header>
    </>
  );
}
