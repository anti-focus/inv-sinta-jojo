import Image from "next/image"
import { Heart } from "lucide-react"

const milestones = [
  {
    year: "2019",
    title: "We First Met",
    description:
      "Our paths crossed at a mutual friend's birthday party. Little did we know, that chance encounter would change our lives forever. Jojo spilled coffee on Sinta's dress, and the rest is history.",
    image: "/images/gallery-3.jpg",
  },
  {
    year: "2021",
    title: "First Date",
    description:
      "After months of friendship and countless late-night conversations, Jojo finally gathered the courage to ask Sinta out. We watched the sunset at the beach and knew this was something special.",
    image: "/images/gallery-2.jpg",
  },
  {
    year: "2024",
    title: "The Proposal",
    description:
      "Under a canopy of twinkling lights in the garden where we shared our first dance, Jojo got down on one knee. Through happy tears, Sinta said yes to forever.",
    image: "/images/gallery-4.jpg",
  },
]

export function StorySection() {
  return (
    <section id="story" className="py-20 md:py-32 bg-card">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16 md:mb-24">
          <p className="text-primary text-sm tracking-[0.3em] uppercase mb-4">
            How It All Began
          </p>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-semibold text-foreground mb-6">
            Our Love Story
          </h2>
          <div className="flex items-center justify-center gap-3">
            <span className="w-12 h-px bg-border" />
            <Heart className="w-5 h-5 text-accent fill-accent" />
            <span className="w-12 h-px bg-border" />
          </div>
        </div>

        {/* Timeline */}
        <div className="max-w-5xl mx-auto">
          {milestones.map((milestone, index) => (
            <div
              key={milestone.year}
              className={`flex flex-col md:flex-row items-center gap-8 md:gap-12 mb-16 md:mb-24 last:mb-0 ${
                index % 2 === 1 ? "md:flex-row-reverse" : ""
              }`}
            >
              {/* Image */}
              <div className="w-full md:w-1/2">
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-lg">
                  <Image
                    src={milestone.image}
                    alt={milestone.title}
                    fill
                    className="object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>

              {/* Content */}
              <div className="w-full md:w-1/2 text-center md:text-left">
                <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary text-sm font-medium rounded-full mb-4">
                  {milestone.year}
                </span>
                <h3 className="font-serif text-2xl md:text-3xl font-semibold text-foreground mb-4">
                  {milestone.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {milestone.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Quote */}
        <div className="max-w-3xl mx-auto text-center mt-16 md:mt-24 pt-16 md:pt-24 border-t border-border">
          <blockquote className="font-serif text-2xl md:text-3xl text-foreground italic leading-relaxed mb-6">
            &ldquo;Whatever our souls are made of, yours and mine are the same.&rdquo;
          </blockquote>
          <cite className="text-muted-foreground text-sm tracking-wider not-italic">
            — Emily Brontë
          </cite>
        </div>
      </div>
    </section>
  )
}
