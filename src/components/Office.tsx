"use client"

export function Office() {
    return (
        <section id="office" className="py-20 bg-gray-50">
            <div className="container px-4 md:px-6 max-w-6xl mx-auto">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary mb-4">
                        Conheça o nosso escritório
                    </h2>
                    <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
                        Um ambiente moderno e acolhedor, projetado para oferecer conforto e privacidade no atendimento aos nossos clientes.
                    </p>
                </div>
                <div className="rounded-xl overflow-hidden shadow-2xl">
                    <img
                        src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2301&auto=format&fit=crop"
                        alt="Nosso Escritório"
                        className="w-full h-[500px] object-cover hover:scale-105 transition-transform duration-700"
                    />
                </div>
            </div>
        </section>
    )
}
