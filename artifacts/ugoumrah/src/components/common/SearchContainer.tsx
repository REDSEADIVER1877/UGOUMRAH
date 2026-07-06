import { useState, type FormEvent } from "react";
import { useLocation } from "wouter";
import { Search, Calendar, Users } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

/**
 * Generic search widget used on the homepage hero and package listings.
 * Purely presentational for now — it navigates to /packages with a query
 * string instead of hitting a real search API.
 */
export function SearchContainer() {
  const [, navigate] = useLocation();
  const [destination, setDestination] = useState("");
  const [date, setDate] = useState("");
  const [travelers, setTravelers] = useState("");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (destination) params.set("destination", destination);
    if (date) params.set("date", date);
    if (travelers) params.set("travelers", travelers);
    navigate(`/packages${params.toString() ? `?${params.toString()}` : ""}`);
  }

  return (
    <Card className="shadow-lg">
      <CardContent>
        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_auto]"
        >
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              className="pl-9"
              placeholder="Where to? Makkah, Madinah..."
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              aria-label="Destination"
            />
          </div>
          <div className="relative">
            <Calendar className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              className="pl-9"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              aria-label="Travel date"
            />
          </div>
          <div className="relative">
            <Users className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              className="pl-9"
              type="number"
              min={1}
              placeholder="Travelers"
              value={travelers}
              onChange={(e) => setTravelers(e.target.value)}
              aria-label="Number of travelers"
            />
          </div>
          <Button type="submit" size="lg">
            Search
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
