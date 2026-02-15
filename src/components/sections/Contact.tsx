"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Mail, MessageSquare } from "lucide-react";

export function Contact() {
  return (
    <section id="contact" className="py-24 md:py-32 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] bg-[var(--accent)]/8 rounded-full blur-[120px] -z-10" />
      <div className="absolute bottom-12 right-8 w-48 h-48 md:w-56 md:h-56 rounded-2xl overflow-hidden opacity-20 ring-1 ring-white/10 hidden lg:block">
        <Image src="/iantwo.webp" alt="" fill className="object-cover" sizes="224px" />
      </div>

      <div className="container mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl mx-auto space-y-8"
        >
          <h2 className="font-[family-name:var(--font-serif)] text-4xl md:text-5xl font-semibold tracking-tight section-title inline-block">
            Get in Touch
          </h2>
          <p className="text-lg text-muted-foreground">
            Interested in collaboration or have questions about my research?
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }} className="w-full sm:w-auto flex justify-center">
              <a href="mailto:ian@iangoodfellow.com" className="block w-full sm:w-auto">
                <Button
                  size="lg"
                  className="w-full sm:w-auto rounded-full px-8 py-6 text-base bg-[var(--accent)] hover:bg-[var(--accent-soft)] text-[#0c0b09] font-medium border-0"
                >
                  <Mail className="mr-2 w-5 h-5" />
                  Send Email
                </Button>
              </a>
            </motion.div>
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }} className="w-full sm:w-auto flex justify-center">
              <a href="https://twitter.com/goodfellow_ian" target="_blank" rel="noopener noreferrer" className="block w-full sm:w-auto">
                <Button
                  variant="outline"
                  size="lg"
                  className="w-full sm:w-auto rounded-full px-8 py-6 text-base border-[var(--accent)]/40 hover:bg-[var(--accent-muted)] hover:border-[var(--accent)]/60"
                >
                  <MessageSquare className="mr-2 w-5 h-5" />
                  Contact via Twitter
                </Button>
              </a>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
