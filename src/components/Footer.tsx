import Link from "next/link"
import { Instagram, Linkedin, Facebook } from "lucide-react"

export function Footer() {
    return (
        <footer className="bg-[#1a1a1a] text-white py-16 border-t border-white/10">
            <div className="container px-4 md:px-6 max-w-7xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
                    {/* Brand Column */}
                    <div className="space-y-4">
                        <h2 className="text-2xl font-serif font-bold tracking-tight text-white">
                            Thiago Alcantara
                            <span className="text-secondary block text-xs font-sans font-normal tracking-widest uppercase">
                                Advocacia
                            </span>
                        </h2>
                        <p className="text-gray-400 text-sm leading-relaxed">
                            Comprometidos com a excelência jurídica e a defesa incansável dos direitos de nossos clientes.
                        </p>
                        <div className="flex items-center gap-4 pt-2">
                            <Link href="#" className="text-gray-400 hover:text-secondary transition-colors p-2 hover:bg-white/5 rounded-full">
                                <Instagram size={20} />
                                <span className="sr-only">Instagram</span>
                            </Link>
                            <Link href="#" className="text-gray-400 hover:text-secondary transition-colors p-2 hover:bg-white/5 rounded-full">
                                <Linkedin size={20} />
                                <span className="sr-only">LinkedIn</span>
                            </Link>
                            <Link href="#" className="text-gray-400 hover:text-secondary transition-colors p-2 hover:bg-white/5 rounded-full">
                                <Facebook size={20} />
                                <span className="sr-only">Facebook</span>
                            </Link>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-lg font-serif font-semibold mb-6 text-secondary">Links Rápidos</h3>
                        <ul className="space-y-3 text-sm text-gray-400">
                            <li>
                                <Link href="#home" className="hover:text-white transition-colors">Início</Link>
                            </li>
                            <li>
                                <Link href="#about" className="hover:text-white transition-colors">Sobre Nós</Link>
                            </li>
                            <li>
                                <Link href="#practice-areas" className="hover:text-white transition-colors">Áreas de Atuação</Link>
                            </li>
                            <li>
                                <Link href="#contact" className="hover:text-white transition-colors">Contato</Link>
                            </li>
                        </ul>
                    </div>

                    {/* Practice Areas */}
                    <div>
                        <h3 className="text-lg font-serif font-semibold mb-6 text-secondary">Áreas de Atuação</h3>
                        <ul className="space-y-3 text-sm text-gray-400">
                            <li>
                                <Link href="#" className="hover:text-white transition-colors">Direito Civil</Link>
                            </li>
                            <li>
                                <Link href="#" className="hover:text-white transition-colors">Direito Empresarial</Link>
                            </li>
                            <li>
                                <Link href="#" className="hover:text-white transition-colors">Direito Trabalhista</Link>
                            </li>
                            <li>
                                <Link href="#" className="hover:text-white transition-colors">Consultoria Jurídica</Link>
                            </li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h3 className="text-lg font-serif font-semibold mb-6 text-secondary">Contato</h3>
                        <ul className="space-y-4 text-sm text-gray-400">
                            <li className="flex items-start gap-3">
                                <span className="font-semibold text-white min-w-[70px]">Endereço:</span>
                                <span>Belo Horizonte - MG</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <span className="font-semibold text-white min-w-[70px]">Telefone:</span>
                                <span>+55 (31) 97401-1149</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <span className="font-semibold text-white min-w-[70px]">Email:</span>
                                <span>contato@thiagoalcantaraadv.com.br</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <span className="font-semibold text-white min-w-[70px]">Horário:</span>
                                <span>Seg - Sex: 09:00 - 18:00</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
                    <p>&copy; {new Date().getFullYear()} Thiago Alcantara Advocacia. Todos os direitos reservados.</p>
                    <div className="flex items-center gap-6">
                        <div className="flex items-center gap-2 opacity-30 hover:opacity-50 transition-opacity">
                            <span className="text-xs font-light tracking-widest uppercase">Bevon Digital</span>
                            <img src="/bevon-logo.png" alt="Bevon Digital" className="h-6 w-auto grayscale" />
                        </div>
                        <div className="flex gap-6">
                            <Link href="#" className="hover:text-gray-300 transition-colors">Termos de Uso</Link>
                            <Link href="#" className="hover:text-gray-300 transition-colors">Privacidade</Link>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    )
}
