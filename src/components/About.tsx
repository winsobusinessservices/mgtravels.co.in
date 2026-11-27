import React from "react";
import { motion } from "framer-motion";
import { ShieldCheck, Award, Users, Zap, Globe, Eye } from "lucide-react";

const coreValues = [
  { icon: ShieldCheck, label: "Safety First" },
  { icon: Award, label: "Integrity" },
  { icon: Users, label: "Client Focus" },
  { icon: Zap, label: "Innovation" },
  { icon: Globe, label: "Sustainability" }
];

const cards = [
  {
    icon: Eye,
    title: "Our Vision",
    text: "To be the most preferred and trusted corporate mobility partner in India, setting global benchmarks in safety, technology, and reliability.",
    bg: "bg-white",
    iconBg: "bg-primary/10",
    iconColor: "text-primary",
    titleColor: "text-primary",
    textColor: "text-muted-foreground",
    border: "border border-gray-100"
  },
  {
    icon: Zap,
    title: "Our Mission",
    text: "To deliver seamless, safe, and cost-effective employee transportation through innovative technology and operational excellence — every single day.",
    bg: "bg-primary",
    iconBg: "bg-secondary/20",
    iconColor: "text-secondary",
    titleColor: "text-white",
    textColor: "text-white/80",
    border: "border-0"
  },
  {
    icon: ShieldCheck,
    title: "Core Values",
    text: "Safety First, Integrity, Customer Centricity, Innovation, and Sustainability drive everything we do at MG Travels Fleet Management.",
    bg: "bg-white",
    iconBg: "bg-accent/10",
    iconColor: "text-accent",
    titleColor: "text-primary",
    textColor: "text-muted-foreground",
    border: "border border-gray-100"
  }
];

export const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-background overflow-hidden">
      <div className="container mx-auto px-6">
        <motion.div className="text-center max-w-3xl mx-auto mb-6" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <span className="inline-flex items-center gap-2 text-primary font-bold text-sm mb-4 tracking-wider uppercase">
            <span className="w-2 h-2 rounded-full bg-primary inline-block" />
            Est. 2005 · Bangalore
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Who We Are</h2>
          <div className="w-20 h-1 bg-secondary mx-auto mb-6" />
          <p className="text-lg text-muted-foreground">
            Established in 2005, MG Travels has grown to become India's leading corporate transport provider, serving Fortune 500 companies, IT giants, and large enterprises across the nation.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16 bg-primary/5 rounded-2xl p-6 border border-primary/10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
        >
          {[
            { value: "20+", label: "Years of Trust" },
            { value: "1000+", label: "Corporate Clients" },
            { value: "4000+", label: "Fleet Vehicles" },
            { value: "20+", label: "Cities Covered" }
          ].map((item, idx) => (
            <motion.div
              key={item.label}
              className="text-center py-2"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 + idx * 0.08 }}
            >
              <div className="text-3xl md:text-4xl font-bold text-primary">{item.value}</div>
              <div className="text-sm text-muted-foreground mt-1">{item.label}</div>
            </motion.div>
          ))}
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 mb-14">
          {cards.map((c, idx) => (
            <motion.div
              key={c.title}
              className={`${c.bg} ${c.border} p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all hover:-translate-y-1`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.12 }}
            >
              <div className={`w-14 h-14 ${c.iconBg} rounded-2xl flex items-center justify-center mb-6`}>
                <c.icon size={26} className={c.iconColor} />
              </div>
              <h3 className={`text-xl font-bold mb-3 ${c.titleColor}`}>{c.title}</h3>
              <p className={`${c.textColor} leading-relaxed`}>{c.text}</p>
            </motion.div>
          ))}
        </div>

        <motion.div className="text-center" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <p className="text-sm font-semibold text-muted-foreground uppercase tracking-widest mb-5">Our Core Values</p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            {coreValues.map((v, idx) => (
              <motion.div
                key={v.label}
                className="flex items-center gap-2 bg-white border-2 border-primary/15 text-primary px-5 py-2.5 rounded-full font-semibold text-sm shadow-sm hover:border-primary hover:bg-primary hover:text-white transition-all cursor-default"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.07 }}
              >
                <v.icon size={15} />
                {v.label}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
export default About;
