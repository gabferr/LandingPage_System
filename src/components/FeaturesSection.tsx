import { motion } from "framer-motion";
import { Zap, Shield, Globe } from "lucide-react";

const features = [
    {
        icon: <Zap className="w-8 h-8 text-indigo-400" />,
        title: "Alta Performance",
        description: "Otimizado para velocidade máxima com Vite e carregamento assíncrono inteligente.",
    },
    {
        icon: <Shield className="w-8 h-8 text-violet-400" />,
        title: "Segurança de Ponta",
        description: "Arquitetura blindada seguindo as melhores práticas de segurança modernas.",
    },
    {
        icon: <Globe className="w-8 h-8 text-blue-400" />,
        title: "Escala Global",
        description: "Pronto para deploy em edge networks, garantindo baixa latência em qualquer lugar.",
    },
];

export default function FeaturesSection() {
    return (
        <section className="py-24 bg-slate-950 relative">
            <div className="max-w-6xl mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Funcionalidades Core</h2>
                    <p className="text-slate-400 text-lg">Projetado para superar expectativas.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {features.map((feature, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.2 }}
                            viewport={{ once: true }}
                            className="p-8 rounded-2xl bg-slate-900/50 border border-slate-800 hover:border-indigo-500/50 transition-colors backdrop-blur-sm group"
                        >
                            <div className="mb-6 p-4 bg-slate-800/50 rounded-xl inline-block group-hover:bg-slate-800 transition-colors">
                                {feature.icon}
                            </div>
                            <h3 className="text-xl font-semibold text-white mb-3">{feature.title}</h3>
                            <p className="text-slate-400 leading-relaxed">{feature.description}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
