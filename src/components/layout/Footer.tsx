"use client";

import { motion } from "framer-motion";
import { Send, Facebook, Instagram, Twitter, Linkedin } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="relative bg-primary-dark border-t border-glass-cyan mt-20">
      {/* Animated gradient line */}
      <motion.div
        className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary-cyan via-primary-pink to-primary-green"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h3 className="font-bold text-xl gradient-text mb-4">LEGEND</h3>
            <p className="text-sm text-gray-400">
              AI-powered 3D merchandise customization for creators and brands.
            </p>
          </motion.div>

          {/* Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <h4 className="font-semibold mb-4 text-primary-cyan">Products</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <Link href="/products/jersey" className="hover:text-primary-cyan transition">
                  Jerseys
                </Link>
              </li>
              <li>
                <Link href="/products/hoodie" className="hover:text-primary-cyan transition">
                  Hoodies
                </Link>
              </li>
              <li>
                <Link href="/products/tshirt" className="hover:text-primary-cyan transition">
                  T-Shirts
                </Link>
              </li>
              <li>
                <Link href="/products/shoes" className="hover:text-primary-cyan transition">
                  Shoes
                </Link>
              </li>
            </ul>
          </motion.div>

          {/* Company */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h4 className="font-semibold mb-4 text-primary-cyan">Company</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <Link href="/about" className="hover:text-primary-cyan transition">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-primary-cyan transition">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/careers" className="hover:text-primary-cyan transition">
                  Careers
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-primary-cyan transition">
                  Contact
                </Link>
              </li>
            </ul>
          </motion.div>

          {/* Newsletter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <h4 className="font-semibold mb-4 text-primary-cyan">Newsletter</h4>
            <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Enter email"
                className="flex-1 px-3 py-2 bg-glass border border-glass rounded-lg text-sm focus:outline-none focus:border-primary-cyan transition"
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-3 py-2 bg-primary-cyan text-primary-dark rounded-lg hover:bg-primary-green transition"
              >
                <Send size={16} />
              </motion.button>
            </form>
          </motion.div>
        </div>

        {/* Divider */}
        <div className="border-t border-glass my-8" />

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <motion.div
            className="text-sm text-gray-400"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <p>&copy; 2024 Legend. All rights reserved.</p>
          </motion.div>

          <motion.div
            className="flex gap-4"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            viewport={{ once: true }}
          >
            {[
              { icon: Facebook, link: "#" },
              { icon: Instagram, link: "#" },
              { icon: Twitter, link: "#" },
              { icon: Linkedin, link: "#" },
            ].map((social, i) => {
              const Icon = social.icon;
              return (
                <motion.a
                  key={i}
                  href={social.link}
                  className="p-2 hover:bg-glass rounded-lg transition"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <Icon size={18} className="text-primary-cyan" />
                </motion.a>
              );
            })}
          </motion.div>
        </div>
      </div>
    </footer>
  );
}
