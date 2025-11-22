"use client"

import { MessageCircle } from "lucide-react"
import Link from "next/link"

export function FloatingWhatsApp() {
    return (
        <Link
            href="https://wa.me/5531974011149"
            target="_blank"
            rel="noopener noreferrer"
            className="fixed bottom-6 right-6 z-50 bg-[#25D366] hover:bg-[#25D366]/90 text-white p-4 rounded-full shadow-lg transition-all duration-300 hover:scale-110 hover:shadow-xl flex items-center justify-center"
            aria-label="Fale conosco no WhatsApp"
        >
            <MessageCircle size={32} fill="white" className="text-white" />
        </Link>
    )
}
