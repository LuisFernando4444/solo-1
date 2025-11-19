import { Card } from '@/components/ui/card'
import { Swords, Zap, Users } from 'lucide-react'

export function About() {
  return (
    <section id="about" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold font-[family-name:var(--font-orbitron)] text-balance">
              Sobre <span className="text-primary">Solo Leveling</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto text-balance leading-relaxed">
              Em um mundo onde portais conectam nossa realidade a masmorras repletas de monstros, 
              os caçadores surgem como a única esperança da humanidade.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div className="space-y-6">
              <h3 className="text-2xl md:text-3xl font-bold text-balance leading-relaxed">
                A Jornada do Caçador Mais Fraco
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Sung Jin-Woo é conhecido como o "Caçador Mais Fraco do Mundo". Ele mal consegue 
                derrotar os monstros de nível mais baixo. Sua vida muda drasticamente quando, 
                após sobreviver a uma masmorra mortal, ele recebe um poder único: a capacidade de subir de nível.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Ao contrário de outros caçadores cujo poder é fixo, Jin-Woo pode crescer infinitamente. 
                Com cada desafio superado, ele se torna mais forte, desbloqueando habilidades 
                extraordinárias e comandando um exército de sombras.
              </p>
            </div>
            <div className="relative h-96 rounded-xl overflow-hidden">
              <img
                src="/solo-leveling-sung-jinwoo-transformation-weak-to-s.jpg"
                alt="Sung Jin-Woo"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <Card className="p-6 space-y-4 bg-card/50 backdrop-blur border-primary/20 hover:border-primary/50 transition-colors">
              <div className="h-12 w-12 rounded-lg bg-primary/20 flex items-center justify-center">
                <Swords className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold">Sistema de Leveling</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Um sistema único que permite crescimento ilimitado através de missões, 
                combates e superação de limites.
              </p>
            </Card>

            <Card className="p-6 space-y-4 bg-card/50 backdrop-blur border-primary/20 hover:border-primary/50 transition-colors">
              <div className="h-12 w-12 rounded-lg bg-primary/20 flex items-center justify-center">
                <Zap className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold">Exército das Sombras</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                O poder de extrair sombras de inimigos derrotados e comandá-las como 
                soldados leais eternamente.
              </p>
            </Card>

            <Card className="p-6 space-y-4 bg-card/50 backdrop-blur border-primary/20 hover:border-primary/50 transition-colors">
              <div className="h-12 w-12 rounded-lg bg-primary/20 flex items-center justify-center">
                <Users className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold">Guildas & Aliados</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Navegue por um mundo complexo de guildas, alianças e caçadores de elite 
                em busca de poder e sobrevivência.
              </p>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
