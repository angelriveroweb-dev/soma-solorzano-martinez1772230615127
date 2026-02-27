import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { config } from "@/config";

export function Testimonials() {
    const { testimonials } = config;

    return (
        <section id="testimonials" className="py-32 bg-[#0F1216] relative overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="text-center mb-24">
                    <p className="text-[#D4AF37] font-sans text-xs tracking-[0.4em] uppercase font-bold mb-4">Voces de Confianza</p>
                    <h2 className="text-4xl md:text-6xl font-display text-white">
                        Lo que dicen <span className="text-[#D4AF37] italic">nuestros clientes</span>
                    </h2>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {testimonials.map((item: any, i: number) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className="bg-[#15181C] border border-white/5 p-8 rounded-3xl hover:border-[#D4AF37]/30 transition-all duration-500 group"
                        >
                            <div className="flex flex-col h-full">
                                <div className="flex gap-1 mb-6">
                                    {[...Array(5)].map((_, index) => (
                                        <Star key={index} size={16} className="fill-[#D4AF37] text-[#D4AF37]" />
                                    ))}
                                </div>

                                <p className="text-lg font-sans font-light text-white leading-relaxed mb-8 flex-1 italic group-hover:text-[#D4AF37]/90 transition-colors">
                                    "{item.text}"
                                </p>

                                <div className="flex flex-wrap gap-2 mb-8">
                                    {item.tags.map((tag: any, idx: number) => (
                                        <span key={idx} className="bg-[#D4AF37]/10 text-[#D4AF37] text-[10px] uppercase tracking-widest font-bold px-3 py-1 rounded-full border border-[#D4AF37]/20">
                                            {tag}
                                        </span>
                                    ))}
                                </div>

                                <div className="flex items-center gap-4 pt-6 border-t border-white/5">
                                    <div className="w-10 h-10 rounded-full bg-[#D4AF37]/20 flex items-center justify-center text-[#D4AF37] font-display font-bold text-lg">
                                        {item.name.charAt(0)}
                                    </div>
                                    <div>
                                        <p className="text-white font-sans text-sm font-bold tracking-wider uppercase">
                                            {item.name}
                                        </p>
                                        <p className="text-zinc-500 text-[10px] uppercase tracking-widest mt-0.5">
                                            {item.role}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}