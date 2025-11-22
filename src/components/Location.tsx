import { MapPin, Phone, Mail, Clock } from "lucide-react"

export function Location() {
    return (
        <section id="location" className="py-20 bg-gray-50">
            <div className="container px-4 md:px-6 max-w-6xl mx-auto">
                <div className="grid gap-10 lg:grid-cols-2 items-center">
                    <div className="space-y-6">
                        <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary">
                            Nossa Localização
                        </h2>
                        <p className="text-lg text-muted-foreground">
                            Estamos estrategicamente localizados para melhor atendê-lo. Venha nos fazer uma visita ou entre em contato para agendar uma reunião.
                        </p>

                        <div className="space-y-4">
                            <div className="flex items-start gap-3">
                                <MapPin className="w-6 h-6 text-secondary mt-1" />
                                <div>
                                    <h3 className="font-semibold text-primary">Endereço</h3>
                                    <p className="text-muted-foreground">Belo Horizonte - MG</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-3">
                                <Phone className="w-6 h-6 text-secondary mt-1" />
                                <div>
                                    <h3 className="font-semibold text-primary">Telefone</h3>
                                    <p className="text-muted-foreground">+55 (31) 97401-1149</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-3">
                                <Mail className="w-6 h-6 text-secondary mt-1" />
                                <div>
                                    <h3 className="font-semibold text-primary">Email</h3>
                                    <p className="text-muted-foreground">rafapires2210@gmail.com</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-3">
                                <Clock className="w-6 h-6 text-secondary mt-1" />
                                <div>
                                    <h3 className="font-semibold text-primary">Horário de Atendimento</h3>
                                    <p className="text-muted-foreground">Segunda a Sexta: 09:00 - 18:00</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="h-[400px] w-full rounded-lg overflow-hidden shadow-lg border border-gray-200">
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3750.968686094846!2d-43.9386!3d-19.9191!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xa690cacacf2c33%3A0x5b35795e3ad23997!2sBelo%20Horizonte%2C%20MG!5e0!3m2!1spt-BR!2sbr!4v1650000000000!5m2!1spt-BR!2sbr"
                            width="100%"
                            height="100%"
                            style={{ border: 0 }}
                            allowFullScreen
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                        ></iframe>
                    </div>
                </div>
            </div>
        </section>
    )
}
