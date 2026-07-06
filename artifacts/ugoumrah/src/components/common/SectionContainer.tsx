import { cn } from "@/lib/utils";
import { Container } from "./Container";
import type { HTMLAttributes } from "react";

interface SectionContainerProps extends HTMLAttributes<HTMLElement> {
  containerClassName?: string;
}

export function SectionContainer({
  className,
  containerClassName,
  children,
  ...props
}: SectionContainerProps) {
  return (
    <section className={cn("py-12 sm:py-16 lg:py-20", className)} {...props}>
      <Container className={containerClassName}>{children}</Container>
    </section>
  );
}
