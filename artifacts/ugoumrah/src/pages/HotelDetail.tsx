import { useParams, Link } from "wouter";
import { Star, MapPin, Check } from "lucide-react";
import { SectionContainer } from "@/components/common/SectionContainer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MapPlaceholder } from "@/components/common/MapPlaceholder";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import hotelsData from "@/data/hotels.json";
import type { HotelItem } from "@/types/content";

const hotels = hotelsData as HotelItem[];

export default function HotelDetail() {
  const { slug } = useParams<{ slug: string }>();
  const hotel = hotels.find((h) => h.slug === slug);

  if (!hotel) {
    return (
      <SectionContainer className="text-center">
        <h1 className="text-2xl font-bold">Hotel not found</h1>
        <Button asChild className="mt-6">
          <Link href="/hotels">Back to hotels</Link>
        </Button>
      </SectionContainer>
    );
  }

  return (
    <div>
      <div className="relative h-64 w-full overflow-hidden bg-muted sm:h-96">
        <img src={hotel.image} alt={hotel.name} className="h-full w-full object-cover" />
      </div>
      <SectionContainer>
        <ScrollReveal>
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold tracking-tight">{hotel.name}</h1>
              <div className="mt-2 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                <span className="flex items-center gap-1">
                  <MapPin className="h-4 w-4" /> {hotel.city} &middot; {hotel.distanceToHaram} to Haram
                </span>
                <Badge variant="secondary" className="gap-1">
                  <Star className="h-3 w-3 fill-primary text-primary" /> {hotel.rating.toFixed(1)}
                </Badge>
              </div>
            </div>
            <div className="text-right">
              <p className="text-3xl font-bold text-primary">
                {hotel.currency} {hotel.pricePerNight}
              </p>
              <p className="text-sm text-muted-foreground">per night</p>
            </div>
          </div>

          <p className="mt-6 max-w-3xl text-muted-foreground">{hotel.description}</p>

          <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {hotel.amenities.map((amenity) => (
              <div key={amenity} className="flex items-center gap-2 text-sm">
                <Check className="h-4 w-4 text-primary" /> {amenity}
              </div>
            ))}
          </div>

          <div className="mt-8">
            <MapPlaceholder label={`Map of ${hotel.name} (${hotel.city})`} />
          </div>

          <div className="mt-8">
            <Button size="lg">Book this hotel</Button>
          </div>
        </ScrollReveal>
      </SectionContainer>
    </div>
  );
}
