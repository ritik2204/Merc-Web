"use client";

import { motion } from "framer-motion";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Heart, MessageCircle, Share2 } from "lucide-react";

const communityDesigns = [
  {
    id: 1,
    author: "Alex Chen",
    title: "Neon Dream Jersey",
    likes: 234,
    comments: 42,
    thumbnail: "🎨",
  },
  {
    id: 2,
    author: "Sarah Johnson",
    title: "Minimalist Sport",
    likes: 567,
    comments: 89,
    thumbnail: "⚽",
  },
  {
    id: 3,
    author: "Mike Davis",
    title: "Cyberpunk Vibes",
    likes: 892,
    comments: 156,
    thumbnail: "🌐",
  },
  {
    id: 4,
    author: "Emma Wilson",
    title: "Nature Inspired",
    likes: 445,
    comments: 76,
    thumbnail: "🌿",
  },
  {
    id: 5,
    author: "James Brown",
    title: "Retro 90s",
    likes: 678,
    comments: 124,
    thumbnail: "📼",
  },
  {
    id: 6,
    author: "Lisa Anderson",
    title: "Geometric Patterns",
    likes: 734,
    comments: 98,
    thumbnail: "🔷",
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

export default function GalleryPage() {
  return (
    <div className="min-h-screen bg-primary-dark">
      <Header />

      <div className="pt-24 pb-20">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div className="mb-12">
            <h1 className="text-5xl md:text-6xl font-black mb-4 gradient-text">
              Design Gallery
            </h1>
            <p className="text-xl text-gray-300">
              Explore amazing designs created by our community
            </p>
          </motion.div>

          {/* Featured Design */}
          <motion.div
            className="mb-12 glass-lg rounded-2xl overflow-hidden"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="grid md:grid-cols-2 gap-8 p-8">
              <div className="flex items-center justify-center text-9xl">🏆</div>
              <div>
                <div className="inline-block mb-4 px-4 py-2 bg-primary-green text-primary-dark rounded-full text-sm font-bold">
                  ⭐ FEATURED DESIGN
                </div>
                <h2 className="text-3xl md:text-4xl font-black mb-4 gradient-text">
                  "Neon Dream Jersey"
                </h2>
                <p className="text-gray-300 mb-6">
                  Created by Alex Chen • 2,341 likes • 234 comments
                </p>
                <p className="text-gray-400 mb-6">
                  A stunning neon-inspired jersey design that perfectly captures
                  the energy of modern street culture. The combination of
                  vibrant cyan and pink accents creates an eye-catching look
                  that stands out in any crowd.
                </p>
                <button className="px-8 py-3 bg-primary-cyan text-primary-dark rounded-lg font-bold hover:bg-primary-green transition">
                  View Full Design
                </button>
              </div>
            </div>
          </motion.div>

          {/* Community Designs */}
          <h2 className="text-3xl font-black mb-8 text-primary-cyan">
            Community Creations
          </h2>

          <motion.div
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {communityDesigns.map((design) => (
              <motion.div
                key={design.id}
                className="glass-lg rounded-xl overflow-hidden group cursor-pointer hover:border-primary-cyan transition-all"
                variants={itemVariants}
                whileHover={{ y: -8 }}
              >
                {/* Thumbnail */}
                <div className="aspect-square bg-gradient-to-br from-primary-purple/20 to-primary-pink/20 flex items-center justify-center text-6xl group-hover:scale-110 transition-transform">
                  {design.thumbnail}
                </div>

                {/* Info */}
                <div className="p-4">
                  <h3 className="font-bold text-lg mb-1 text-primary-cyan">
                    {design.title}
                  </h3>
                  <p className="text-sm text-gray-400 mb-4">{design.author}</p>

                  {/* Stats */}
                  <div className="flex items-center gap-4 text-sm text-gray-400">
                    <motion.button
                      className="flex items-center gap-1 hover:text-primary-pink transition"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Heart size={16} />
                      {design.likes}
                    </motion.button>
                    <motion.button
                      className="flex items-center gap-1 hover:text-primary-cyan transition"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <MessageCircle size={16} />
                      {design.comments}
                    </motion.button>
                    <motion.button
                      className="flex items-center gap-1 hover:text-primary-green transition"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Share2 size={16} />
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Load More */}
          <motion.div
            className="flex justify-center mt-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <button className="px-8 py-3 border-2 border-primary-cyan text-primary-cyan rounded-lg font-bold hover:bg-primary-cyan hover:text-primary-dark transition">
              Load More Designs
            </button>
          </motion.div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
