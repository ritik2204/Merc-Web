"use client";

import { motion } from "framer-motion";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-primary-dark">
      <Header />

      <div className="pt-24 pb-20">
        <div className="max-w-4xl mx-auto px-4">
          <motion.div
            className="mb-12"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="text-5xl md:text-6xl font-black mb-4 gradient-text">
              About Legend
            </h1>
            <p className="text-xl text-gray-300">
              Revolutionizing merchandise customization with AI and 3D technology
            </p>
          </motion.div>

          <motion.div
            className="space-y-8 text-gray-300"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ staggerChildren: 0.1 }}
          >
            <motion.section
              className="glass-lg rounded-lg p-8"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-2xl font-bold mb-4 text-primary-cyan">
                Our Mission
              </h2>
              <p>
                Legend is dedicated to empowering creators and businesses to design
                extraordinary custom merchandise. We combine cutting-edge 3D
                visualization technology with artificial intelligence to create the
                most intuitive and powerful customization platform ever built.
              </p>
            </motion.section>

            <motion.section
              className="glass-lg rounded-lg p-8"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-2xl font-bold mb-4 text-primary-cyan">
                What Makes Us Different
              </h2>
              <ul className="space-y-3">
                <li>✨ Real-time 3D visualization with studio-quality rendering</li>
                <li>🤖 AI-powered size recommendations for perfect fit</li>
                <li>⚡ 60fps smooth animations and instant updates</li>
                <li>🎨 Unlimited customization options and creative freedom</li>
                <li>🚀 Fast production and reliable global shipping</li>
                <li>💎 Premium quality materials and printing techniques</li>
              </ul>
            </motion.section>

            <motion.section
              className="glass-lg rounded-lg p-8"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-2xl font-bold mb-4 text-primary-cyan">
                Our Technology
              </h2>
              <p>
                Built with the latest web technologies: Next.js 14, React Three Fiber
                for 3D rendering, TensorFlow.js for AI, and Framer Motion for
                beautiful animations. We've optimized every frame to ensure a smooth,
                responsive experience across all devices.
              </p>
            </motion.section>

            <motion.section
              className="glass-lg rounded-lg p-8"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-2xl font-bold mb-4 text-primary-cyan">
                Join Our Community
              </h2>
              <p>
                Become part of a growing community of designers, creators, and brands
                using Legend to bring their visions to life. Share your designs,
                get inspired by others, and let your creativity shine.
              </p>
            </motion.section>
          </motion.div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
