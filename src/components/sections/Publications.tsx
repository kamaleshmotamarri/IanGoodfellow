"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ExternalLink, BookOpen } from "lucide-react";

const publications = [
  { title: "Generative Adversarial Networks", authors: "Goodfellow, I., Pouget-Abadie, J., Mirza, M., Xu, B., Warde-Farley, D., Ozair, S., Courville, A., & Bengio, Y.", year: "2014", venue: "NIPS", link: "https://arxiv.org/abs/1406.2661", featured: true },
  { title: "Intriguing properties of neural networks", authors: "Szegedy, C., Zaremba, W., Sutskever, I., Bruna, J., Erhan, D., Goodfellow, I., & Fergus, R.", year: "2013", venue: "ICLR", link: "https://arxiv.org/abs/1312.6199", featured: true },
  { title: "Deep Learning", authors: "Goodfellow, I., Bengio, Y., & Courville, A.", year: "2016", venue: "MIT Press", link: "https://www.deeplearningbook.org/", featured: true },
  { title: "Explaining and Harnessing Adversarial Examples", authors: "Goodfellow, I., Shlens, J., & Szegedy, C.", year: "2014", venue: "ICLR", link: "https://arxiv.org/abs/1412.6572", featured: false },
  { title: "Deep Learning with Differential Privacy", authors: "Abadi, M., Chu, A., Goodfellow, I., McMahan, H. B., Mironov, I., Talwar, K., & Zhang, L.", year: "2016", venue: "CCS", link: "https://arxiv.org/abs/1607.00133", featured: false },
];

export function Publications() {
  return (
    <section id="publications" className="py-24 md:py-32 bg-[var(--section-alt)]">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="font-[family-name:var(--font-serif)] text-3xl md:text-5xl font-semibold tracking-tight section-title inline-block mb-4">
            Selected Publications
          </h2>
          <p className="text-muted-foreground text-lg">
            Seminal works in the field of deep learning.
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto space-y-5">
          {publications.map((pub, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.06 }}
              whileHover={{ x: 4, transition: { duration: 0.2 } }}
              className="group p-6 rounded-xl border border-[var(--card-border)] bg-[var(--card)] hover:bg-[var(--card)] hover:border-[var(--accent)]/25 transition-all duration-300"
            >
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div className="space-y-2">
                  <h3 className="text-lg font-semibold text-foreground group-hover:text-[var(--accent-soft)] transition-colors flex items-center gap-2 flex-wrap">
                    {pub.title}
                    {pub.featured && (
                      <span className="text-xs px-2.5 py-1 rounded-full bg-[var(--accent-muted)] text-[var(--accent-soft)] border border-[var(--accent)]/25">
                        Featured
                      </span>
                    )}
                  </h3>
                  <p className="text-sm text-muted-foreground">{pub.authors}</p>
                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <BookOpen className="w-3.5 h-3.5" /> {pub.venue}
                    </span>
                    <span>{pub.year}</span>
                  </div>
                </div>
                <a href={pub.link} target="_blank" rel="noopener noreferrer" className="shrink-0">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-muted-foreground hover:text-[var(--accent-soft)] hover:bg-[var(--accent-muted)]"
                  >
                    Read Paper <ExternalLink className="ml-2 w-4 h-4" />
                  </Button>
                </a>
              </div>
            </motion.div>
          ))}

          <motion.div
            className="text-center pt-10"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <motion.a
              href="https://scholar.google.com/citations?user=iVN8ebAAAAAJ&hl=en"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="inline-block"
            >
              <Button variant="outline" className="border-[var(--accent)]/40 hover:bg-[var(--accent-muted)] hover:border-[var(--accent)]/60 rounded-full px-8">
                View Google Scholar Profile
              </Button>
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
