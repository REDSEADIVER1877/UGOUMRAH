import { Link } from "wouter";
import { Star, MapPin } from "lucide-react";
import { HeroContainer } from "@/components/common/HeroContainer";
import { SectionContainer } from "@/components/common/SectionContainer";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import hotelsData from "@/data/hotels.json";
import type { HotelItem } from "@/types/content";

const hotels = hotelsData as HotelItem[];

export default function Hotels() {
  return (
    <div>
      <HeroContainer
        content={{
          eyebrow: "Hotels",
          title: "Stay close to the holy sites",
          subtitle: "Hand-picked hotels in Makkah and Madinah for every budget.",
        }}
      />
      <SectionContainer>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {hotels.map((hotel, index) => (
            <ScrollReveal key={hotel.id} delay={index * 0.05}>
              <Card className="overflow-hidden pt-0 transition-shadow hover:shadow-lg">
                <div className="relative h-48 w-full overflow-hidden bg-muted">
                  <img
                    src={hotel.image}
                    alt={hotel.name}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                  <Badge className="absolute left-3 top-3 gap-1 bg-background/90 text-foreground">
                    <Star className="h-3 w-3 fill-primary text-primary" />
                    {hotel.rating.toFixed(1)}
                  </Badge>
                </div>
                <CardContent className="space-y-2">
                  <h3 className="font-semibold leading-tight">{hotel.name}</h3>
                  <span className="flex items-center gap-1 text-sm text-muted-foreground">
                    <MapPin className="h-3.5 w-3.5" /> {hotel.city} &middot; {hotel.distanceToHaram} to Haram
                  </span>
                  <p className="line-clamp-2 text-sm text-muted-foreground">{hotel.description}</p>
                </CardContent>
                <CardFooter className="flex items-center justify-between">
                  <div>
                    <span className="text-lg font-bold text-foreground">
                      {hotel.currency} {hotel.pricePerNight}
                    </span>
                    <span className="text-sm text-muted-foreground"> / night</span>
                  </div>
                  <Button asChild size="sm">
                    <Link href={`/hotels/${hotel.slug}`}>View details</Link>
                  </Button>
                </CardFooter>
              </Card>
            </ScrollReveal>
          ))}
        </div>
      </SectionContainer>
    </div>
  );
}
