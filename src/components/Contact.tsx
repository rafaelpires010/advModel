"use client"

import { Button } from "./ui/button"

export function Contact() {
    return (
        <section id="contact" className="py-20 bg-primary text-primary-foreground">
            <div className="container px-4 md:px-6 max-w-6xl mx-auto">
                <div className="max-w-3xl mx-auto text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4 text-white">
                        Entre em Contato
                    </h2>
                    <p className="text-gray-300 text-lg">
                        Agende sua consulta ou tire suas dúvidas. Estamos prontos para atender você.
                    </p>
                </div>

                <div className="max-w-2xl mx-auto bg-white text-foreground rounded-lg p-8 shadow-2xl">
                    <form className="space-y-6">
                        <div className="grid md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label htmlFor="name" className="text-sm font-medium">Nome Completo</label>
                                <input
                                    id="name"
                                    type="text"
                                    className="w-full p-3 rounded-md border border-input bg-background text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2"
                                    placeholder="Seu nome"
                                />
                            </div>
                            <div className="space-y-2">
                                <label htmlFor="phone" className="text-sm font-medium">Telefone</label>
                                <input
                                    id="phone"
                                    type="tel"
                                    className="w-full p-3 rounded-md border border-input bg-background text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2"
                                    placeholder="(00) 00000-0000"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label htmlFor="email" className="text-sm font-medium">E-mail</label>
                            <input
                                id="email"
                                type="email"
                                className="w-full p-3 rounded-md border border-input bg-background text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2"
                                placeholder="seu@email.com"
                            />
                        </div>

                        <div className="space-y-2">
                            <label htmlFor="message" className="text-sm font-medium">Mensagem</label>
                            <textarea
                                id="message"
                                className="w-full p-3 min-h-[150px] rounded-md border border-input bg-background text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2 resize-y"
                                placeholder="Descreva brevemente seu caso..."
                            ></textarea>
                        </div>

                        <Button type="submit" className="w-full bg-secondary hover:bg-secondary/90 text-white font-bold py-6 text-lg">
                            Enviar Mensagem
                        </Button>
                    </form>
                </div>
            </div>
        </section>
    )
}
