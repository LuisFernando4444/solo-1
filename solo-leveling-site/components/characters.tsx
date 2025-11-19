import { Card } from '@/components/ui/card'

const characters = [
  {
    name: 'Sung Jin-Woo',
    role: 'Monarca das Sombras',
    description: 'O protagonista que evolui do caçador mais fraco para o mais poderoso através de um sistema único de leveling.',
    image: '/sung-jinwoo-solo-leveling-black-hair-glowing-purpl.jpg',
  },
  {
    name: 'Cha Hae-In',
    role: 'Caçadora Rank S',
    description: 'Uma das caçadoras mais fortes da Coreia, conhecida por suas habilidades excepcionais com espada.',
    image: '/cha-hae-in-solo-leveling-blonde-female-knight-armo.jpg',
  },
  {
    name: 'Yoo Jin-Ho',
    role: 'Vice-Mestre',
    description: 'Leal companheiro de Jin-Woo e vice-mestre de sua guilda, proveniente de uma família rica.',
    image: '/yoo-jinho-solo-leveling-young-man-business-suit.jpg',
  },
  {
    name: 'Sung Jin-Ah',
    role: 'Irmã de Jin-Woo',
    description: 'A irmã mais nova de Jin-Woo, cuja segurança é uma das maiores motivações do protagonista.',
    image: '/sung-jinah-solo-leveling-young-girl-school-uniform.jpg',
  },
]

export function Characters() {
  return (
    <section id="characters" className="py-24">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold font-[family-name:var(--font-orbitron)] text-balance">
              Personagens <span className="text-primary">Principais</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto text-balance leading-relaxed">
              Conheça os heróis e aliados que tornam Solo Leveling uma experiência épica e inesquecível.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {characters.map((character) => (
              <Card
                key={character.name}
                className="group overflow-hidden bg-card/50 backdrop-blur border-primary/20 hover:border-primary transition-all duration-300"
              >
                <div className="relative h-80 overflow-hidden">
                  <img
                    src={character.image || "/placeholder.svg"}
                    alt={character.name}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent opacity-90" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 space-y-2">
                    <h3 className="text-xl font-bold text-balance">{character.name}</h3>
                    <p className="text-sm text-primary font-mono">{character.role}</p>
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-sm text-muted-foreground leading-relaxed">{character.description}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
