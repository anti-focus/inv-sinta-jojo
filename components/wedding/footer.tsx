import { Heart, Mail, Phone, MapPin, Instagram, Facebook } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-foreground text-card/90 py-16 md:py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          {/* Top Section */}
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl md:text-4xl font-semibold text-card mb-4">
              Sinta & Jojo
            </h2>
            <p className="text-card/70 font-serif italic text-lg">
              May 23, 2026
            </p>
          </div>

          {/* Contact Info Grid */}
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8 mb-12 pb-12 border-b border-card/20">
            {/* Contact */}
            <div className="text-center">
              <h4 className="font-semibold text-card text-sm tracking-wider uppercase mb-4">
                Contact Us
              </h4>
              <ul className="space-y-3">
                <li>
                  <a
                    href="mailto:sintajojo2026@gmail.com"
                    className="inline-flex items-center gap-2 text-card/70 hover:text-card transition-colors text-sm"
                  >
                    <Mail className="w-4 h-4" />
                    sintajojo2026@gmail.com
                  </a>
                </li>
                <li>
                  <a
                    href="tel:+15551234567"
                    className="inline-flex items-center gap-2 text-card/70 hover:text-card transition-colors text-sm"
                  >
                    <Phone className="w-4 h-4" />
                    +1 (555) 123-4567
                  </a>
                </li>
              </ul>
            </div>

            {/* Venue */}
            <div className="text-center">
              <h4 className="font-semibold text-card text-sm tracking-wider uppercase mb-4">
                Venue Location
              </h4>
              <a
                href="https://maps.google.com/?q=Rose+Garden+Chapel,+Sunset+Valley,+CA"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-start gap-2 text-card/70 hover:text-card transition-colors text-sm"
              >
                <MapPin className="w-4 h-4 mt-0.5 shrink-0" />
                <span>
                  Rose Garden Chapel
                  <br />
                  123 Blossom Lane
                  <br />
                  Sunset Valley, CA 90210
                </span>
              </a>
            </div>

            {/* Social */}
            <div className="text-center sm:col-span-2 md:col-span-1">
              <h4 className="font-semibold text-card text-sm tracking-wider uppercase mb-4">
                Follow Our Journey
              </h4>
              <div className="flex items-center justify-center gap-4">
                <a
                  href="https://instagram.com/sintajojo2026"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-card/10 flex items-center justify-center text-card/70 hover:bg-card/20 hover:text-card transition-colors"
                  aria-label="Instagram"
                >
                  <Instagram className="w-5 h-5" />
                </a>
                <a
                  href="https://facebook.com/sintajojo2026"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-card/10 flex items-center justify-center text-card/70 hover:bg-card/20 hover:text-card transition-colors"
                  aria-label="Facebook"
                >
                  <Facebook className="w-5 h-5" />
                </a>
              </div>
              <p className="text-card/50 text-xs mt-3">#SintaAndJojo2026</p>
            </div>
          </div>

          {/* Bottom Section */}
          <div className="text-center">
            <p className="flex items-center justify-center gap-2 text-card/60 text-sm">
              Made with
              <Heart className="w-4 h-4 text-accent fill-accent" />
              for our special day
            </p>
            <p className="text-card/40 text-xs mt-2">
              © 2026 Sinta & Jojo. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
