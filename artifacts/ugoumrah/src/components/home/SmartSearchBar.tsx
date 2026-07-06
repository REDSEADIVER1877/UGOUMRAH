import { useState, type FormEvent } from "react";
import { useLocation } from "wouter";
import { Search, Calendar, Users, ArrowRight } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

/**
 * Hero "Smart Search" bar — glass pill treatment, sits inside the full-screen
 * hero. Purely presentational for now; navigates to /packages with a query.
 */
export function SmartSearchBar() {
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
    <form
      onSubmit={handleSubmit}
      className="flex w-full max-w-3xl flex-col gap-2 rounded-[2rem] border border-white/20 bg-white/10 p-2 shadow-2xl backdrop-blur-2xl sm:flex-row sm:items-center sm:rounded-full"
    >
      <div className="relative flex-1">
        <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-white/60" />
        <Input
          className="rounded-full border-0 bg-transparent pl-11 text-white placeholder:text-white/50 focus-visible:ring-white/30"
          placeholder="Where to? Makkah, Madinah..."
          value={destination}
          onChange={(e) => setDestination(e.target.value)}
          aria-label="Destination"
        />
      </div>
      <div className="hidden h-6 w-px bg-white/20 sm:block" />
      <div className="relative flex-1">
        <Calendar className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-white/60" />
        <Input
          className="rounded-full border-0 bg-transparent pl-11 text-white [color-scheme:dark] focus-visible:ring-white/30"
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          aria-label="Travel date"
        />
      </div>
      <div className="hidden h-6 w-px bg-white/20 sm:block" />
      <div className="relative flex-1">
        <Users className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-white/60" />
        <Input
          className="rounded-full border-0 bg-transparent pl-11 text-white placeholder:text-white/50 focus-visible:ring-white/30"
          type="number"
          min={1}
          placeholder="Pilgrims"
          value={travelers}
          onChange={(e) => setTravelers(e.target.value)}
          aria-label="Number of travelers"
        />
      </div>
      <Button type="submit" size="lg" variant="gold" className="shrink-0 gap-2">
        Search
        <ArrowRight className="h-4 w-4" />
      </Button>
    </form>
  );
}
