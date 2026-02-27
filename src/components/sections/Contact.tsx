import { motion } from "framer-motion";
import { MapPin, Phone, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { config } from "@/config";

export function Contact() {
    const { contact } = config;

    return (
        <section id="contact" className="relative py-32 bg-[#0F1216]">
            <div className="container mx-auto px-6 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                    {/* Info */}
                    <div>
                        <h2 className="text-5xl font-display text-white mb-12">
                            Contacto <span className="text-[#D4AF37]">Directo</span>
                        </h2>

                        <div className="space-y-8 mb-16">
                            <div className="flex items-start gap-4">
                                <MapPin className="w-6 h-6 text-[#D4AF37] mt-1" />
                                <div>
                                    <h4 className="text-white font-sans uppercase tracking-widest text-sm mb-2">Ubicación</h4>
                                    <p className="text-zinc-400 max-w-xs">{contact.address}</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <Phone className="w-6 h-6 text-[#D4AF37] mt-1" />
                                <div>
                                    <h4 className="text-white font-sans uppercase tracking-widest text-sm mb-2">Teléfono</h4>
                                    <p className="text-zinc-400">{contact.phone}</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <Mail className="w-6 h-6 text-[#D4AF37] mt-1" />
                                <div>
                                    <h4 className="text-white font-sans uppercase tracking-widest text-sm mb-2">Email</h4>
                                    <p className="text-zinc-400">{contact.email}</p>
                                </div>
                            </div>
                        </div>

                        <Button
                            className="w-full bg-white text-black hover:bg-[#D4AF37] rounded-none py-4 uppercase tracking-widest text-sm font-bold transition-colors"
                            onClick={() => window.open(contact.mapLink, '_blank')}
                        >
                            VER EN GOOGLE MAPS
                        </Button>
                    </div>

                    {/* Map Visual */}
                    <div className="h-[500px] w-full bg-zinc-900 relative overflow-hidden grayscale invert contrast-125 brightness-75 border border-white/10">
                         <iframe 
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3766.155708873468!2d-99.6580979249653!3d19.27557198197022!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x85cd899120610305%3A0x6442655383568972!2sIgnacio%20Ray%C3%B3n%20Sur%20103%2C%205%20de%20Mayo%2C%2050090%20Toluca%20de%20Lerdo%2C%20M%C3%A9x.!5e0!3m2!1ses-419!2smx!4v1707925000000!5m2!1ses-419!2smx" 
                            width="100%" 
                            height="100%" 
                            style={{ border: 0 }} 
                            allowFullScreen 
                            loading="lazy" 
                            referrerPolicy="no-referrer-when-downgrade"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}