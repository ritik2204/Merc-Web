"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Button from "@/components/ui/Button";
import { useCartStore } from "@/store/cartStore";
import { Check } from "lucide-react";
import Link from "next/link";

type CheckoutStep = "shipping" | "payment" | "review" | "success";

export default function CheckoutPage() {
  const [currentStep, setCurrentStep] = useState<CheckoutStep>("shipping");
  const items = useCartStore((state) => state.items);
  const totalPrice = useCartStore((state) => state.totalPrice);
  const clearCart = useCartStore((state) => state.clearCart);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    zipCode: "",
    country: "",
  });

  const steps = [
    { id: "shipping", label: "Shipping" },
    { id: "payment", label: "Payment" },
    { id: "review", label: "Review" },
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleOrderComplete = () => {
    clearCart();
    setCurrentStep("success");
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0 },
  };

  if (currentStep === "success") {
    return (
      <div className="min-h-screen bg-primary-dark">
        <Header />
        <div className="pt-24 pb-20">
          <div className="max-w-2xl mx-auto px-4">
            <motion.div
              className="glass-lg rounded-2xl p-12 text-center"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              <motion.div
                className="text-6xl mb-6"
                animate={{ rotate: 360, scale: [1, 1.1, 1] }}
                transition={{ duration: 0.6 }}
              >
                🎉
              </motion.div>

              <h1 className="text-4xl font-black mb-4 gradient-text">
                Order Confirmed!
              </h1>

              <p className="text-gray-300 mb-8">
                Thank you for your order. We're preparing your custom designs for
                printing and will ship soon.
              </p>

              <div className="glass rounded-lg p-6 mb-8 text-left">
                <h2 className="font-bold text-primary-cyan mb-4">
                  Order #ORD-{Math.random().toString(36).substr(2, 9).toUpperCase()}
                </h2>
                <div className="space-y-2 text-sm">
                  <p>Items: {items.length}</p>
                  <p>Total: ${(totalPrice * 1.1).toFixed(2)}</p>
                  <p>Estimated Delivery: 5-7 business days</p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/">
                  <Button variant="primary" size="lg">
                    Back to Home
                  </Button>
                </Link>
                <Link href="/customizer">
                  <Button variant="secondary" size="lg">
                    Create Another
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-primary-dark">
      <Header />

      <div className="pt-24 pb-20">
        <div className="max-w-6xl mx-auto px-4">
          {/* Stepper */}
          <div className="mb-12">
            <div className="flex items-center justify-center gap-4 mb-8">
              {steps.map((step, index) => (
                <motion.div key={step.id} className="flex items-center gap-4">
                  <motion.div
                    className={cn(
                      "w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg transition-all",
                      currentStep === step.id
                        ? "bg-primary-cyan text-primary-dark glow-cyan"
                        : steps.indexOf(step) < steps.indexOf(steps.find((s) => s.id === currentStep) || steps[0])
                          ? "bg-primary-green text-primary-dark"
                          : "bg-glass text-gray-400"
                    )}
                  >
                    {steps.indexOf(step) < steps.indexOf(steps.find((s) => s.id === currentStep) || steps[0]) ? (
                      <Check size={24} />
                    ) : (
                      index + 1
                    )}
                  </motion.div>
                  <span className={cn(
                    "font-semibold",
                    currentStep === step.id ? "text-primary-cyan" : "text-gray-400"
                  )}>
                    {step.label}
                  </span>
                  {index < steps.length - 1 && (
                    <div className={cn(
                      "w-12 h-1 rounded-full",
                      steps.indexOf(step) < steps.indexOf(steps.find((s) => s.id === currentStep) || steps[0])
                        ? "bg-primary-green"
                        : "bg-glass"
                    )} />
                  )}
                </motion.div>
              ))}
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Form */}
            <div className="lg:col-span-2">
              <motion.div
                className="glass-lg rounded-lg p-8"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
              >
                {currentStep === "shipping" && (
                  <div>
                    <h2 className="text-2xl font-bold mb-6 text-primary-cyan">
                      Shipping Address
                    </h2>
                    <div className="space-y-4">
                      <motion.input
                        type="text"
                        name="name"
                        placeholder="Full Name"
                        value={formData.name}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 bg-glass border border-glass rounded-lg focus:border-primary-cyan focus:outline-none transition"
                        variants={itemVariants}
                      />
                      <motion.input
                        type="email"
                        name="email"
                        placeholder="Email"
                        value={formData.email}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 bg-glass border border-glass rounded-lg focus:border-primary-cyan focus:outline-none transition"
                        variants={itemVariants}
                      />
                      <motion.input
                        type="tel"
                        name="phone"
                        placeholder="Phone Number"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 bg-glass border border-glass rounded-lg focus:border-primary-cyan focus:outline-none transition"
                        variants={itemVariants}
                      />
                      <motion.input
                        type="text"
                        name="address"
                        placeholder="Street Address"
                        value={formData.address}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 bg-glass border border-glass rounded-lg focus:border-primary-cyan focus:outline-none transition"
                        variants={itemVariants}
                      />
                      <div className="grid md:grid-cols-2 gap-4">
                        <motion.input
                          type="text"
                          name="city"
                          placeholder="City"
                          value={formData.city}
                          onChange={handleInputChange}
                          className="px-4 py-3 bg-glass border border-glass rounded-lg focus:border-primary-cyan focus:outline-none transition"
                          variants={itemVariants}
                        />
                        <motion.input
                          type="text"
                          name="state"
                          placeholder="State/Province"
                          value={formData.state}
                          onChange={handleInputChange}
                          className="px-4 py-3 bg-glass border border-glass rounded-lg focus:border-primary-cyan focus:outline-none transition"
                          variants={itemVariants}
                        />
                      </div>
                      <div className="grid md:grid-cols-2 gap-4">
                        <motion.input
                          type="text"
                          name="zipCode"
                          placeholder="ZIP Code"
                          value={formData.zipCode}
                          onChange={handleInputChange}
                          className="px-4 py-3 bg-glass border border-glass rounded-lg focus:border-primary-cyan focus:outline-none transition"
                          variants={itemVariants}
                        />
                        <motion.input
                          type="text"
                          name="country"
                          placeholder="Country"
                          value={formData.country}
                          onChange={handleInputChange}
                          className="px-4 py-3 bg-glass border border-glass rounded-lg focus:border-primary-cyan focus:outline-none transition"
                          variants={itemVariants}
                        />
                      </div>
                    </div>
                  </div>
                )}

                {currentStep === "payment" && (
                  <div>
                    <h2 className="text-2xl font-bold mb-6 text-primary-cyan">
                      Payment Details
                    </h2>
                    <div className="space-y-4">
                      <motion.div
                        className="glass rounded-lg p-4 text-center border-2 border-primary-cyan text-primary-cyan"
                        variants={itemVariants}
                      >
                        <p className="font-semibold">💳 Stripe Payment Integration</p>
                        <p className="text-sm text-gray-400 mt-2">
                          Secure payment processing powered by Stripe
                        </p>
                      </motion.div>
                      <p className="text-sm text-gray-400">
                        In production, this would show the full Stripe payment form with credit card details, billing address, and 3D Secure verification.
                      </p>
                    </div>
                  </div>
                )}

                {currentStep === "review" && (
                  <div>
                    <h2 className="text-2xl font-bold mb-6 text-primary-cyan">
                      Review Order
                    </h2>
                    <div className="space-y-4">
                      <div className="glass rounded-lg p-4">
                        <h3 className="font-semibold text-primary-cyan mb-2">
                          Shipping Address
                        </h3>
                        <p className="text-sm text-gray-300">{formData.name}</p>
                        <p className="text-sm text-gray-300">{formData.address}</p>
                        <p className="text-sm text-gray-300">
                          {formData.city}, {formData.state} {formData.zipCode}
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </motion.div>
            </div>

            {/* Order Summary */}
            <div>
              <motion.div
                className="glass-lg rounded-lg p-6 sticky top-24"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <h2 className="text-lg font-bold mb-4 text-primary-cyan">
                  Order Summary
                </h2>

                <div className="space-y-3 mb-6 pb-6 border-b border-glass">
                  {items.map((item) => (
                    <div key={item.id} className="flex justify-between text-sm">
                      <span>{item.product.name} x{item.quantity}</span>
                      <span>${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                </div>

                <div className="space-y-2 mb-6">
                  <div className="flex justify-between text-sm">
                    <span>Subtotal:</span>
                    <span>${totalPrice.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Tax (10%):</span>
                    <span>${(totalPrice * 0.1).toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between font-bold">
                    <span>Total:</span>
                    <span className="gradient-text text-lg">
                      ${(totalPrice * 1.1).toFixed(2)}
                    </span>
                  </div>
                </div>

                <div className="space-y-2">
                  <Button
                    variant="primary"
                    size="lg"
                    className="w-full"
                    onClick={() => {
                      if (currentStep === "shipping") {
                        setCurrentStep("payment");
                      } else if (currentStep === "payment") {
                        setCurrentStep("review");
                      } else if (currentStep === "review") {
                        handleOrderComplete();
                      }
                    }}
                  >
                    {currentStep === "review" ? "Place Order" : "Continue"}
                  </Button>
                  {currentStep !== "shipping" && (
                    <Button
                      variant="secondary"
                      size="md"
                      className="w-full"
                      onClick={() => {
                        if (currentStep === "payment") {
                          setCurrentStep("shipping");
                        } else if (currentStep === "review") {
                          setCurrentStep("payment");
                        }
                      }}
                    >
                      Back
                    </Button>
                  )}
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}

function cn(...classes: (string | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}
