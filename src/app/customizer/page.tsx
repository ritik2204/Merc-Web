"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Palette, Image as ImageIcon, Type, Grid } from "lucide-react";
import Header from "@/components/layout/Header";
import ProductViewer from "@/components/3d/ProductViewer";
import { useDesignStore } from "@/store/designStore";
import { Design, ProductType } from "@/types";
import Button from "@/components/ui/Button";
import Link from "next/link";

type TabType = "colors" | "graphics" | "text" | "patterns" | "preview";

const DEFAULT_PRODUCT_TYPE: ProductType = "jersey";

export default function CustomizerPage() {
  const [activeTab, setActiveTab] = useState<TabType>("colors");
  const [isMobile, setIsMobile] = useState(false);
  const design = useDesignStore((state) => state.design);
  const setDesign = useDesignStore((state) => state.setDesign);
  const updateColors = useDesignStore((state) => state.updateColors);

  useEffect(() => {
    // Initialize design if not already set
    if (!design) {
      const newDesign: Design = {
        id: Math.random().toString(36).substr(2, 9),
        userId: "",
        productId: "",
        productType: DEFAULT_PRODUCT_TYPE,
        colors: {
          base: "#000000",
          accent: "#00e1ff",
          metallic: 0.3,
          glossy: 0.5,
        },
        graphics: [],
        text: [],
        patterns: [],
        createdAt: new Date(),
        updatedAt: new Date(),
        name: "My Design",
        isPublic: false,
      };
      setDesign(newDesign);
    }

    // Check if mobile
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, [design, setDesign]);

  const tabs = [
    { id: "colors" as TabType, label: "Colors", icon: Palette },
    { id: "graphics" as TabType, label: "Graphics", icon: ImageIcon },
    { id: "text" as TabType, label: "Text", icon: Type },
    { id: "patterns" as TabType, label: "Patterns", icon: Grid },
    { id: "preview" as TabType, label: "Preview", icon: null },
  ];

  if (!design) {
    return (
      <div className="min-h-screen bg-primary-dark flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-primary-cyan" />
          <p className="mt-4 text-primary-cyan">Loading customizer...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-primary-dark">
      <Header />

      <div className="pt-20">
        <div className="grid lg:grid-cols-3 gap-6 p-4 md:p-6 max-w-7xl mx-auto">
          {/* Left: 3D Viewer */}
          <motion.div
            className="lg:col-span-2 h-full"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="h-[500px] md:h-[700px]">
              <ProductViewer design={design} productType={design.productType} />
            </div>
          </motion.div>

          {/* Right: Control Panel */}
          <motion.div
            className="lg:col-span-1"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            {/* Tabs */}
            <div className="glass-lg rounded-lg p-4 mb-4 overflow-x-auto">
              <div className="flex gap-2 md:flex-col">
                {tabs.map((tab) => {
                  const Icon = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`flex-1 md:w-full px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                        activeTab === tab.id
                          ? "bg-primary-cyan text-primary-dark"
                          : "bg-glass text-gray-300 hover:bg-glass-dark"
                      }`}
                    >
                      {Icon && <Icon className="inline mr-2" size={16} />}
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Tab Content */}
            <motion.div
              key={activeTab}
              className="glass-lg rounded-lg p-6 mb-4 max-h-96 overflow-y-auto"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              {activeTab === "colors" && (
                <div>
                  <h3 className="text-lg font-bold mb-4 text-primary-cyan">
                    Colors
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium mb-2 text-gray-300">
                        Base Color
                      </label>
                      <input
                        type="color"
                        value={design.colors.base}
                        onChange={(e) =>
                          updateColors({
                            ...design.colors,
                            base: e.target.value,
                          })
                        }
                        className="w-full h-10 rounded-lg cursor-pointer border border-glass"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2 text-gray-300">
                        Accent Color
                      </label>
                      <input
                        type="color"
                        value={design.colors.accent}
                        onChange={(e) =>
                          updateColors({
                            ...design.colors,
                            accent: e.target.value,
                          })
                        }
                        className="w-full h-10 rounded-lg cursor-pointer border border-glass"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2 text-gray-300">
                        Metallic ({design.colors.metallic.toFixed(2)})
                      </label>
                      <input
                        type="range"
                        min="0"
                        max="1"
                        step="0.1"
                        value={design.colors.metallic}
                        onChange={(e) =>
                          updateColors({
                            ...design.colors,
                            metallic: parseFloat(e.target.value),
                          })
                        }
                        className="w-full"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2 text-gray-300">
                        Glossy ({design.colors.glossy.toFixed(2)})
                      </label>
                      <input
                        type="range"
                        min="0"
                        max="1"
                        step="0.1"
                        value={design.colors.glossy}
                        onChange={(e) =>
                          updateColors({
                            ...design.colors,
                            glossy: parseFloat(e.target.value),
                          })
                        }
                        className="w-full"
                      />
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "graphics" && (
                <div className="text-center text-gray-400">
                  <p className="text-sm">Graphics editor coming soon!</p>
                </div>
              )}

              {activeTab === "text" && (
                <div className="text-center text-gray-400">
                  <p className="text-sm">Text editor coming soon!</p>
                </div>
              )}

              {activeTab === "patterns" && (
                <div className="text-center text-gray-400">
                  <p className="text-sm">Patterns editor coming soon!</p>
                </div>
              )}

              {activeTab === "preview" && (
                <div className="text-center text-gray-400">
                  <p className="text-sm">Preview section coming soon!</p>
                </div>
              )}
            </motion.div>

            {/* Action Buttons */}
            <div className="space-y-3">
              <Link href="/cart" className="w-full block">
                <Button variant="primary" size="md" className="w-full">
                  Add to Cart
                </Button>
              </Link>
              <Button variant="secondary" size="md" className="w-full">
                Save Design
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
