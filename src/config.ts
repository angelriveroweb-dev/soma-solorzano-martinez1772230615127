export const config = {
    // Critical: Landing Client ID
    landingClientId: "f6d6aecd-a790-4bc2-98ca-1811db491c7e",
    
    supabase: {
        url: import.meta.env.VITE_SUPABASE_URL,
        anonKey: import.meta.env.VITE_SUPABASE_ANON_KEY,
    },
    
    bookingUrl: "#contact",
    paymentLink: "#",
    googleMapsReviewUrl: "https://www.google.com/maps/search/?api=1&query=Soma+Contadores+Ignacio+Rayón+sur+103+Toluca",

    analytics: {
        webhookUrl: import.meta.env.VITE_SPEED_WEBHOOK || "",
    },

    dynamicContent: {
        city: "Toluca",
        localAnchor: "Ignacio Rayón sur 103",
        stats: {
            items: [
                { label: "Años de Experiencia", value: "28", suffix: "+" },
                { label: "Clientes Satisfechos", value: "500", suffix: "+" },
                { label: "Casos Resueltos", value: "98", suffix: "%" }
            ]
        },
        specialization: {
            title: "Contable & Fiscal",
            pain: "¿Problemas con el SAT?",
            ego: "Recupera tu Tranquilidad",
            hook: "Defensa Estratégica"
        },
        roadmap: [
            { step: "01", title: "Diagnóstico", desc: "Evaluación inicial de su situación fiscal y contable." },
            { step: "02", title: "Estrategia", desc: "Plan de regularización o gestión optimizada." },
            { step: "03", title: "Tranquilidad", desc: "Cumplimiento total y orden financiero." }
        ],
        services: [
             { title: "Defensa Fiscal", desc: "Resolución de problemas con el SAT y regularización de obligaciones.", price: "Estratégico" },
             { title: "Contabilidad General", desc: "Gestión contable precisa para personas físicas y morales.", price: "Mensual" },
             { title: "Peritajes Contables", desc: "Análisis forense y dictámenes expertos para litigios.", price: "Especializado" }
        ]
    },

    testimonials: [
        {
            name: "Susana Burelo Jiménez",
            role: "Cliente Satisfecho",
            text: "Excelente lugar y trato con profesionalismo, me ayudaron a resolver dudas y a llevar mi contabilidad con orden.",
            tags: ["Profesionalismo", "Orden"]
        },
        {
            name: "Karina Diaz",
            role: "Cliente Satisfecho",
            text: "Fueron muy amables con mi situación fiscal y me ayudaron a salir muy bien del problema en el que estaba.",
            tags: ["Amabilidad", "Resolución"]
        },
        {
            name: "Simhiya Dominguez",
            role: "Cliente Satisfecho",
            text: "El personal atiende con mucha amabilidad y está en capacitación continua.",
            tags: ["Capacitación", "Atención"]
        }
    ],

    contact: {
        phone: "+52 722 380 6980",
        email: "somacapacitacion@gmail.com",
        address: "Ignacio Rayón sur 103 despacho 7 Col, 5 de Mayo, 50090 Toluca de Lerdo, Méx.",
        mapLink: "https://www.google.com/maps/search/?api=1&query=Soma+Contadores+Ignacio+Rayón+sur+103+Toluca"
    }
};