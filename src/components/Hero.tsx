import Link from "next/link"
import { Button } from "./ui/button"

export function Hero() {
    return (
        <section id="home" className="relative h-screen min-h-[700px] lg:min-h-[800px] flex items-center justify-center overflow-hidden">
            {/* Background Image with Overlay */}
            <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-black/60 z-10" /> {/* Slightly lighter overlay for better image visibility while keeping text readable */}
                <img
                    src="/office-hero.jpg"
                    alt="Escritório de Advocacia"
                    className="w-full h-full object-cover object-center"
                />
            </div>

            <div className="container relative z-20 px-4 md:px-6 text-center text-white">
                <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold tracking-tight mb-8 animate-in fade-in slide-in-from-bottom-4 duration-1000 drop-shadow-lg">
                    Excelência jurídica para proteger seus direitos com segurança e confiança.
                </h1>
                <p className="text-lg md:text-xl lg:text-2xl text-gray-100 max-w-3xl mx-auto mb-10 animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-200 font-light tracking-wide drop-shadow-md">
                    Atuação estratégica, moderna e comprometida em oferecer soluções jurídicas claras, eficientes e alinhadas às suas necessidades.
                </p>
                <div className="flex flex-col sm:flex-row gap-5 justify-center animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-300">
                    <Button size="lg" variant="outline" className="bg-transparent text-white border-white hover:bg-white hover:text-primary min-w-[200px] text-lg h-14" asChild>
                        <Link href="#practice-areas">Conheça as Áreas</Link>
                    </Button>
                </div>
            </div>
        </section>
    )
}
