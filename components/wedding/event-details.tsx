import { MapPin, Clock, CalendarDays, Utensils, Music, Camera } from "lucide-react"

const events = [
  {
    title: "The Ceremony",
    time: "3:00 PM",
    venue: "Rose Garden Chapel",
    address: "123 Blossom Lane, Sunset Valley, CA 90210",
    description:
      "Join us as we exchange vows in an intimate ceremony surrounded by our closest family and friends.",
    icon: CalendarDays,
  },
  {
    title: "The Reception",
    time: "5:30 PM",
    venue: "Grand Willow Estate",
    address: "456 Willow Creek Drive, Sunset Valley, CA 90210",
    description:
      "Celebrate with us over dinner, dancing, and joyous festivities as we begin our new chapter together.",
    icon: Utensils,
  },
]

const highlights = [
  {
    icon: Clock,
    title: "Timeline",
    items: ["3:00 PM - Ceremony", "4:00 PM - Cocktails", "5:30 PM - Reception", "11:00 PM - Send Off"],
  },
  {
    icon: Music,
    title: "Entertainment",
    items: ["Live Jazz Band", "DJ & Dancing", "Photo Booth", "Sparkler Exit"],
  },
  {
    icon: Camera,
    title: "Dress Code",
    items: ["Formal Attire", "Garden Party Elegant", "Soft Pastel Colors", "Comfortable Shoes for Dancing"],
  },
]

export function EventDetails() {
  return (
    <section id="details" className="py-20 md:py-32 bg-secondary/50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16 md:mb-24">
          <p className="text-primary text-sm tracking-[0.3em] uppercase mb-4">
            Save The Date
          </p>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-semibold text-foreground mb-6">
            Event Details
          </h2>
          <p className="text-lg md:text-xl text-foreground font-serif">
            Saturday, May 23rd, 2026
          </p>
        </div>

        {/* Event Cards */}
        <div className="grid md:grid-cols-2 gap-6 md:gap-8 max-w-5xl mx-auto mb-16 md:mb-24">
          {events.map((event) => (
            <div
              key={event.title}
              className="bg-card rounded-2xl p-8 md:p-10 shadow-sm border border-border hover:shadow-md transition-shadow"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <event.icon className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-serif text-2xl font-semibold text-foreground">
                    {event.title}
                  </h3>
                  <p className="text-primary font-medium">{event.time}</p>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold text-foreground mb-1">
                    {event.venue}
                  </h4>
                  <div className="flex items-start gap-2 text-muted-foreground">
                    <MapPin className="w-4 h-4 mt-1 shrink-0" />
                    <span className="text-sm">{event.address}</span>
                  </div>
                </div>

                <p className="text-muted-foreground leading-relaxed">
                  {event.description}
                </p>

                <a
                  href={`https://maps.google.com/?q=${encodeURIComponent(event.address)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors text-sm font-medium"
                >
                  <MapPin className="w-4 h-4" />
                  View on Maps
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Highlights */}
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-3 gap-6 md:gap-8">
            {highlights.map((highlight) => (
              <div
                key={highlight.title}
                className="bg-card rounded-2xl p-6 md:p-8 text-center shadow-sm border border-border"
              >
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-5">
                  <highlight.icon className="w-7 h-7 text-primary" />
                </div>
                <h4 className="font-serif text-xl font-semibold text-foreground mb-4">
                  {highlight.title}
                </h4>
                <ul className="space-y-2">
                  {highlight.items.map((item) => (
                    <li key={item} className="text-muted-foreground text-sm">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
