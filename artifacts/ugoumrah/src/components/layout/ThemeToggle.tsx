import { Sun, Moon, Palette } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useUIStore } from "@/lib/store/useUIStore";
import type { ThemeName } from "@/lib/design-tokens";

const order: ThemeName[] = ["light", "dark", "brand"];

const icons: Record<ThemeName, typeof Sun> = {
  light: Sun,
  dark: Moon,
  brand: Palette,
};

/** Cycles light -> dark -> brand theme. Persisted via Zustand + localStorage. */
export function ThemeToggle() {
  const theme = useUIStore((state) => state.theme);
  const setTheme = useUIStore((state) => state.setTheme);
  const Icon = icons[theme];

  function handleClick() {
    const nextIndex = (order.indexOf(theme) + 1) % order.length;
    setTheme(order[nextIndex]);
  }

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={handleClick}
      aria-label={`Switch theme (current: ${theme})`}
    >
      <Icon className="h-4 w-4" />
    </Button>
  );
}
