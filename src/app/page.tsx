"use client";

import { motion } from "framer-motion";
import { ChevronDown, Play } from "lucide-react";
import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ParticleBackground from "@/components/3d/ParticleBackground";
import Button from "@/components/ui/Button";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.3,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8 },
  },
};

export default function Home() {
  return (
    <div className="relative w-full bg-primary-dark overflow-hidden">
      <ParticleBackground />

      {/* Header */}
      <Header />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-4 pt-20 z-10">
        <div className="max-w-7xl mx-auto w-full">
          <motion.div
            className="glass-lg glass-lg rounded-2xl p-8 md:p-16 text-center max-w-3xl mx-auto relative"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* Badge */}
            <motion.div
              className="inline-block mb-6"
              variants={itemVariants}
            >
              <span className="text-xs font-bold text-primary-cyan tracking-widest uppercase px-4 py-2 rounded-full border border-glass-cyan glow-cyan">
                🚀 Next Generation Customization
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              className="text-4xl md:text-6xl lg:text-7xl font-black mb-6 leading-tight"
              variants={itemVariants}
            >
              <span className="gradient-text">DESIGN YOUR</span>
              <br />
              <span className="gradient-text">LEGEND</span>
            </motion.h1>

            {/* Subline */}
            <motion.p
              className="text-lg md:text-xl text-gray-300 mb-8 max-w-2xl mx-auto"
              variants={itemVariants}
            >
              AI-Powered 3D Customization • Perfect Fit Guarantee
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
              variants={itemVariants}
            >
              <Link href="/customizer">
                <Button variant="primary" size="lg" className="group">
                  START CREATING
                  <span className="ml-2 inline-block group-hover:translate-x-1 transition-transform">
                    →
                  </span>
                </Button>
              </Link>
              <Button variant="outline" size="lg" className="gap-2">
                <Play size={18} /> WATCH DEMO
              </Button>
            </motion.div>

            {/* Scroll Indicator */}
            <motion.div
              className="absolute bottom-8 left-1/2 -translate-x-1/2"
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <div className="flex flex-col items-center gap-2">
                <p className="text-xs text-primary-cyan uppercase tracking-widest font-bold">
                  Scroll to explore
                </p>
                <ChevronDown className="text-primary-cyan glow-cyan" />
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="relative py-20 px-4 z-10">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            className="text-4xl md:text-5xl font-black text-center mb-16 gradient-text"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            Why Choose Legend?
          </motion.h2>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: "✨",
                title: "3D Real-Time Preview",
                description: "See your design come to life instantly with stunning 3D rendering",
              },
              {
                icon: "🤖",
                title: "AI Size Scan",
                description: "Get perfect fit recommendations using advanced AI body measurements",
              },
              {
                icon: "⚡",
                title: "Lightning Fast",
                description: "60fps smooth animations and instant design updates throughout",
              },
              {
                icon: "🎨",
                title: "Unlimited Customization",
                description: "Colors, patterns, graphics, text, and effects - full creative control",
              },
              {
                icon: "📦",
                title: "Premium Quality",
                description: "High-quality printing on premium materials with quality guarantee",
              },
              {
                icon: "🚀",
                title: "Fast Shipping",
                description: "Same-day processing and fast global shipping to your doorstep",
              },
            ].map((feature, i) => (
              <motion.div
                key={i}
                className="glass-lg glass-lg rounded-xl p-6 border border-glass-cyan hover:border-primary-cyan transition-colors group cursor-pointer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
              >
                <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-2 text-primary-cyan">
                  {feature.title}
                </h3>
                <p className="text-gray-400 text-sm">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-20 px-4 z-10">
        <motion.div
          className="max-w-4xl mx-auto glass-lg glass-lg rounded-2xl p-12 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-black mb-4 gradient-text">
            Ready to Create?
          </h2>
          <p className="text-lg text-gray-300 mb-8">
            Join thousands of creators designing their legend today
          </p>
          <Link href="/customizer">
            <Button variant="primary" size="lg">
              Start Customizing Now
            </Button>
          </Link>
        </motion.div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
}
