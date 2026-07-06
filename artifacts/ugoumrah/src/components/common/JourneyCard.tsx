import { Link } from "wouter";
import { Star, MapPin, Clock } from "lucide-react";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { JourneyItem } from "@/types/content";

interface JourneyCardProps {
  journey: JourneyItem;
}

/** Card used for Umrah package listings (list + detail entry points). */
export function JourneyCard({ journey }: JourneyCardProps) {
  return (
    <Card className="overflow-hidden pt-0 transition-shadow hover:shadow-lg">
      <div className="relative h-48 w-full overflow-hidden bg-muted">
        <img
          src={journey.image}
          alt={journey.title}
          className="h-full w-full object-cover"
          loading="lazy"
        />
        <Badge className="absolute left-3 top-3 gap-1 bg-background/90 text-foreground">
          <Star className="h-3 w-3 fill-primary text-primary" />
          {journey.rating.toFixed(1)}
        </Badge>
      </div>
      <CardContent className="space-y-2">
        <h3 className="font-semibold leading-tight">{journey.title}</h3>
        <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
          <span className="flex items-center gap-1">
            <MapPin className="h-3.5 w-3.5" /> {journey.location}
          </span>
          <span className="flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" /> {journey.duration}
          </span>
        </div>
        <p className="line-clamp-2 text-sm text-muted-foreground">{journey.description}</p>
      </CardContent>
      <CardFooter className="flex items-center justify-between">
        <div>
          <span className="text-lg font-bold text-foreground">
            {journey.currency} {journey.price.toLocaleString()}
          </span>
          <span className="text-sm text-muted-foreground"> / person</span>
        </div>
        <Button asChild size="sm">
          <Link href={`/packages/${journey.slug}`}>View details</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
