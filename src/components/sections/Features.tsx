import { motion } from "framer-motion";
import { config } from "@/config";

export function Features() {
    const { services } = config.dynamicContent;

    return (
        <section id="features" className="py-32 bg-[#0F1216] border-t border-white/5">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row justify-between items-end mb-20">
                    <div className="max-w-2xl">
                        <p className="text-[#D4AF37] font-sans text-xs tracking-[0.3em] uppercase mb-4 font-bold">
                            Nuestros Servicios
                        </p>
                        <h2 className="text-5xl md:text-7xl font-display text-white leading-tight">
                            Soluciones Contables <span className="text-[#D4AF37] italic">Integrales</span>
                        </h2>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/10 border border-white/10">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2 }}
                            className="group relative p-12 bg-[#0F1216] hover:bg-[#15181C] transition-all duration-700"
                        >
                            <span className="font-mono text-[10px] text-[#D4AF37] mb-8 block opacity-50">SERVICIO 0{index + 1}</span>

                            <h3 className="text-3xl font-display text-white mb-6 group-hover:text-[#D4AF37] transition-colors">
                                {service.title}
                            </h3>

                            <div className="space-y-4 mb-8">
                                <p className="text-zinc-400 font-sans font-light text-base leading-relaxed">
                                    {service.desc}
                                </p>
                            </div>

                            <div className="pt-8 border-t border-white/5">
                                <p className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold mb-1">Modalidad</p>
                                <p className="text-white font-display text-lg tracking-tight group-hover:text-[#D4AF37] transition-colors">
                                    {service.price}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}