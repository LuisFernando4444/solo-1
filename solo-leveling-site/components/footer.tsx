import { Button } from '@/components/ui/button'

export function Footer() {
  return (
    <footer className="py-12 border-t border-border">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div className="space-y-4">
              <h3 className="text-xl font-bold font-[family-name:var(--font-orbitron)] text-primary">
                SOLO LEVELING
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Entre no mundo dos caçadores e testemunhe a ascensão do mais improvável dos heróis.
              </p>
            </div>

            <div className="space-y-4">
              <h4 className="font-bold">Links Rápidos</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#hero" className="hover:text-primary transition-colors">Início</a></li>
                <li><a href="#about" className="hover:text-primary transition-colors">Sobre</a></li>
                <li><a href="#characters" className="hover:text-primary transition-colors">Personagens</a></li>
                <li><a href="#gallery" className="hover:text-primary transition-colors">Galeria</a></li>
              </ul>
            </div>

            <div className="space-y-4">
              <h4 className="font-bold">Recursos</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-primary transition-colors">Ler Manhwa</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Assistir Anime</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Wiki</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Merchandise</a></li>
              </ul>
            </div>

            <div className="space-y-4">
              <h4 className="font-bold">Newsletter</h4>
              <p className="text-sm text-muted-foreground">
                Receba atualizações sobre novos capítulos e episódios.
              </p>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Seu e-mail"
                  className="flex-1 px-3 py-2 rounded-lg bg-secondary border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                />
                <Button size="sm" className="bg-primary hover:bg-primary/90">
                  Enviar
                </Button>
              </div>
            </div>
          </div>

          <div className="pt-8 border-t border-border text-center text-sm text-muted-foreground">
            <p>© 2025 Solo Leveling. Baseado na obra de Chugong. Todos os direitos reservados.</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
