"use client";

import { motion } from "framer-motion";
import { Github, Twitter, Linkedin, Mail } from "lucide-react";

const socialLinks = [
  { href: "https://twitter.com/goodfellow_ian", label: "Twitter", icon: Twitter },
  { href: "https://github.com/goodfeli", label: "GitHub", icon: Github },
  { href: "https://www.linkedin.com/in/ian-goodfellow-b7187213/", label: "LinkedIn", icon: Linkedin },
  { href: "mailto:ian@iangoodfellow.com", label: "Email", icon: Mail },
];

export function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="border-t border-[var(--card-border)] bg-[var(--section-alt)] py-14 mt-16"
    >
      <div className="container mx-auto px-4 flex flex-col items-center gap-6">
        <div className="flex gap-8">
          {socialLinks.map((link, i) => (
            <motion.a
              key={link.label}
              href={link.href}
              target={link.href.startsWith("mailto:") ? undefined : "_blank"}
              rel={link.href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
              className="text-muted-foreground hover:text-[var(--accent-soft)] transition-colors"
              aria-label={link.label}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: i * 0.06 }}
              whileHover={{ scale: 1.15, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              <link.icon className="w-5 h-5" />
            </motion.a>
          ))}
        </div>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="text-sm text-muted-foreground text-center"
        >
          © {new Date().getFullYear()} Ian Goodfellow. All rights reserved.
        </motion.p>
      </div>
    </motion.footer>
  );
}
