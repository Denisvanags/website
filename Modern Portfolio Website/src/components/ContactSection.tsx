"use client";

import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import emailjs from "@emailjs/browser";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    project: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await emailjs.send(
        "service_hlgbp8j",
        "template_contact",
        {
          from_name: formData.name,
          from_email: formData.email,
          project: formData.project,
          message: formData.message,
          to_email: "dandocontact@gmail.com",
        },
        "PS4dEQFgFkrC0lzvr"
      );

      setStatus("success");
      setFormData({ name: "", email: "", project: "", message: "" });
    } catch (error) {
      console.error("EmailJS Error:", error);
      setStatus("error");
    }

    setIsSubmitting(false);
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section id="contact" className="py-32 bg-slate-900 relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/3 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-light text-white mb-6">
            Let's Create Together
          </h2>
          <p className="text-xl text-white/70 max-w-2xl mx-auto">
            Ready to transform your digital presence? Get in touch with us and
            let's discuss how we can bring your vision to life.
          </p>
        </motion.div>

        {/* Form container with overlay */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-purple-600/20 rounded-3xl blur-xl -m-4" />

          <div className="relative backdrop-blur-xl bg-white/5 rounded-3xl p-8 md:p-12 border border-white/10 shadow-2xl overflow-hidden">
            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-white font-medium">Name</label>
                  <Input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="bg-white/10 border-white/20 text-white placeholder:text-white/50 
                               focus:bg-white/15 focus:border-blue-400"
                    placeholder="Your full name"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-white font-medium">Email</label>
                  <Input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="bg-white/10 border-white/20 text-white placeholder:text-white/50 
                               focus:bg-white/15 focus:border-blue-400"
                    placeholder="your@email.com"
                  />
                </div>
              </div>

              {/* Fixed Dropdown */}
              <div className="space-y-2">
                <label className="text-white font-medium">Project Type</label>
                <div className="relative">
                  <select
                    name="project"
                    value={formData.project}
                    onChange={handleInputChange}
                    required
                    className="w-full appearance-none px-4 py-3 rounded-lg 
                               bg-white/10 border border-white/20 text-white 
                               backdrop-blur-sm focus:bg-white/15 
                               focus:border-blue-400 placeholder:text-white/50 
                               transition"
                  >
                    <option value="" disabled className="bg-slate-900 text-white">
                      Select a project type
                    </option>
                    <option value="website" className="bg-slate-900 text-white">
                      Website Design
                    </option>
                    <option value="mobile" className="bg-slate-900 text-white">
                      Mobile App
                    </option>
                    <option value="ecommerce" className="bg-slate-900 text-white">
                      E-commerce
                    </option>
                    <option value="branding" className="bg-slate-900 text-white">
                      Branding
                    </option>
                    <option value="other" className="bg-slate-900 text-white">
                      Other
                    </option>
                  </select>

                  {/* Custom dropdown arrow */}
                  <svg
                    className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-white/70"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-white font-medium">Message</label>
                <Textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                  rows={5}
                  className="bg-white/10 border-white/20 text-white placeholder:text-white/50 
                             focus:bg-white/15 focus:border-blue-400 resize-none"
                  placeholder="Tell us how we can help..."
                />
              </div>

              <div className="flex justify-center">
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-600 
                             hover:from-blue-600 hover:to-purple-700 text-white 
                             font-medium rounded-full text-lg shadow-lg 
                             hover:shadow-xl transition-all disabled:opacity-50"
                >
                  {isSubmitting ? "Sending..." : "Send Message"}
                </Button>
              </div>
            </form>

            {/* Overlay message */}
            <AnimatePresence>
              {status === "success" && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.6 }}
                  className="absolute inset-0 flex items-center justify-center rounded-3xl
                             backdrop-blur-3xl bg-slate-900/90"
                >
                  <div className="text-center space-y-4 px-6">
                    <h3 className="text-3xl md:text-4xl font-semibold text-white">
                      Message Sent ✨
                    </h3>
                    <p className="text-lg md:text-xl text-white/80 leading-relaxed">
                      Thank you for reaching out! I’ll get back to you as soon as possible.
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
