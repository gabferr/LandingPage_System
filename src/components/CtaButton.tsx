import { motion } from "framer-motion";
import type { ReactNode } from "react";

interface CtaButtonProps {
    children: ReactNode;
    onClick?: () => void;
    className?: string;
}

export default function CtaButton({ children, onClick, className = "" }: CtaButtonProps) {
    return (
        <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            animate={{
                boxShadow: [
                    "0 0 0 rgba(99, 102, 241, 0)",
                    "0 0 20px rgba(99, 102, 241, 0.5)",
                    "0 0 0 rgba(99, 102, 241, 0)",
                ],
            }}
            transition={{
                boxShadow: {
                    duration: 2,
                    repeat: Infinity,
                },
            }}
            onClick={onClick}
            className={`px-8 py-4 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-lg shadow-lg border border-indigo-400/30 backdrop-blur-sm transition-colors ${className}`}
        >
            {children}
        </motion.button>
    );
}
