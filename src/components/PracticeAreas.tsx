"use client"

import { Scale, Briefcase, Users, FileText } from "lucide-react"
import { useEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"

const areas = [
    {
        title: "Direito Civil",
        description: "Resolução de conflitos, contratos, responsabilidade civil, família e sucessões.",
        icon: Scale,
    },
    {
        title: "Direito Empresarial",
        description: "Assessoria jurídica para empresas, contratos mercantis, societário e compliance.",
        icon: Briefcase,
    },
    {
        title: "Direito Trabalhista",
        description: "Defesa de direitos trabalhistas, consultoria preventiva e contencioso.",
        icon: Users,
    },
    {
        title: "Consultoria Jurídica",
        description: "Pareceres, análise de riscos e orientação estratégica para tomada de decisões.",
        icon: FileText,
    },
]

export function PracticeAreas() {
    const [isVisible, setIsVisible] = useState(false)
    const sectionRef = useRef<HTMLElement>(null)

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true)
                    observer.disconnect()
                }
            },
            { threshold: 0.1 }
        )

        if (sectionRef.current) {
            observer.observe(sectionRef.current)
        }

        return () => observer.disconnect()
    }, [])

    return (
        <section id="practice-areas" ref={sectionRef} className="py-24 bg-muted/30">
            <div className="container px-4 md:px-6 lg:px-8 max-w-7xl mx-auto">
                <div className={cn(
                    "text-center mb-20 space-y-4 transition-all duration-1000 transform",
                    isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                )}>
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-primary">
                        Áreas de Atuação
                    </h2>
                    <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
                        Atuação especializada e abrangente para atender diversas necessidades jurídicas com competência.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
                    {areas.map((area, index) => (
                        <div
                            key={index}
                            className={cn(
                                "bg-white p-8 lg:p-10 rounded-xl shadow-sm border border-border hover:shadow-lg hover:border-secondary/50 transition-all duration-700 group flex flex-col items-start",
                                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-20"
                            )}
                            style={{ transitionDelay: `${index * 150}ms` }}
                        >
                            <div className="mb-6 inline-flex p-4 rounded-full bg-muted group-hover:bg-secondary/10 text-primary group-hover:text-secondary transition-colors">
                                <area.icon size={36} />
                            </div>
                            <h3 className="text-xl lg:text-2xl font-serif font-bold mb-4 text-primary">{area.title}</h3>
                            <p className="text-muted-foreground leading-relaxed text-base">
                                {area.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
