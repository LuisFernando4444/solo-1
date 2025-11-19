import { Button } from '@/components/ui/button'
import { Play, ChevronDown } from 'lucide-react'

export function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/solo-leveling-sung-jinwoo-dark-epic-fantasy-warrio.jpg"
          alt="Solo Leveling Hero"
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/50 to-background" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="space-y-4">
            <div className="inline-block px-4 py-2 bg-primary/20 border border-primary rounded-full text-sm text-primary font-mono mb-4">
              SISTEMA DE LEVELING ATIVADO
            </div>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold font-[family-name:var(--font-orbitron)] tracking-tight text-balance">
              SOLO <span className="text-primary">LEVELING</span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto text-balance leading-relaxed">
              Do caçador mais fraco ao Monarca das Sombras. Testemunhe a jornada épica de Sung Jin-Woo.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-lg px-8 py-6">
              <Play className="mr-2 h-5 w-5" />
              Assistir Agora
            </Button>
            <Button size="lg" variant="outline" className="text-lg px-8 py-6 border-primary/50 hover:bg-primary/10">
              Ler Manhwa
            </Button>
          </div>

          <div className="pt-12 grid grid-cols-3 gap-8 max-w-2xl mx-auto">
            <div className="space-y-2">
              <div className="text-3xl md:text-4xl font-bold text-primary font-mono">180+</div>
              <div className="text-sm text-muted-foreground">Capítulos</div>
            </div>
            <div className="space-y-2">
              <div className="text-3xl md:text-4xl font-bold text-primary font-mono">10M+</div>
              <div className="text-sm text-muted-foreground">Leitores</div>
            </div>
            <div className="space-y-2">
              <div className="text-3xl md:text-4xl font-bold text-primary font-mono">9.8</div>
              <div className="text-sm text-muted-foreground">Avaliação</div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <ChevronDown className="h-8 w-8 text-primary" />
        </div>
      </div>
    </section>
  )
}
