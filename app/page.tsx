import { Navigation } from "@/components/wedding/navigation"
import { HeroSection } from "@/components/wedding/hero-section"
import { StorySection } from "@/components/wedding/story-section"
import { EventDetails } from "@/components/wedding/event-details"
import { GallerySection } from "@/components/wedding/gallery-section"
import { RSVPSection } from "@/components/wedding/rsvp-section"
import { Footer } from "@/components/wedding/footer"

export default function WeddingPage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <HeroSection />
      <StorySection />
      <EventDetails />
      <GallerySection />
      <RSVPSection />
      <Footer />
    </main>
  )
}
