export function Gallery() {
  const images = [
    '/solo-leveling-epic-battle-scene-monsters.jpg',
    '/solo-leveling-shadow-army-purple-glow.jpg',
    '/solo-leveling-dungeon-raid-team.jpg',
    '/solo-leveling-sung-jinwoo-power-awakening.jpg',
    '/solo-leveling-boss-fight-dramatic.jpg',
    '/solo-leveling-guild-headquarters.jpg',
  ]

  return (
    <section id="gallery" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold font-[family-name:var(--font-orbitron)] text-balance">
              Galeria <span className="text-primary">Épica</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto text-balance leading-relaxed">
              Explore os momentos mais icônicos e batalhas épicas da série.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {images.map((image, index) => (
              <div
                key={index}
                className="group relative h-64 rounded-xl overflow-hidden cursor-pointer"
              >
                <img
                  src={image || "/placeholder.svg"}
                  alt={`Solo Leveling Gallery ${index + 1}`}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="text-white font-bold text-lg">Ver Imagem</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
