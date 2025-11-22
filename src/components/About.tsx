import Image from "next/image"

export function About() {
    return (
        <section id="about" className="py-20 bg-white">
            <div className="container px-4 md:px-6">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <div className="relative h-[500px] w-full rounded-lg overflow-hidden shadow-xl">
                        {/* Placeholder for Thiago's photo */}
                        <img
                            src="https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=1974&auto=format&fit=crop"
                            alt="Thiago Alcantara"
                            className="object-cover object-top w-full h-full"
                        />
                    </div>

                    <div className="space-y-6">
                        <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary relative inline-block">
                            Sobre Thiago Alcantara
                            <span className="absolute -bottom-2 left-0 w-1/3 h-1 bg-secondary"></span>
                        </h2>

                        <div className="space-y-4 text-muted-foreground text-lg leading-relaxed">
                            <p>
                                Thiago Alcantara é advogado com atuação dedicada em direito civil, empresarial e trabalhista.
                                Com anos de experiência e um histórico sólido de resultados, sua missão é oferecer atendimento
                                personalizado, estratégico e eficiente para cada cliente.
                            </p>
                            <p>
                                Graduado pelas melhores instituições e em constante atualização, Thiago combina conhecimento
                                técnico profundo com uma visão prática e orientada para soluções. Ele acredita que cada caso
                                é único e merece uma atenção detalhada para garantir a melhor defesa dos interesses de seus clientes.
                            </p>
                            <p>
                                Pautado pela ética, transparência e compromisso, o escritório se destaca pelo atendimento
                                humanizado e pela busca incansável pela excelência jurídica.
                            </p>
                        </div>

                        <div className="pt-4">
                            <div className="flex items-center gap-4">
                                <div className="h-px flex-1 bg-border"></div>
                                <p className="font-serif italic text-primary text-xl">Thiago Alcantara</p>
                                <div className="h-px flex-1 bg-border"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
