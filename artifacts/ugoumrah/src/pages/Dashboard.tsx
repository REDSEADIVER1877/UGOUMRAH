import { Wallet, Package, FileCheck, Bot } from "lucide-react";
import { SectionContainer } from "@/components/common/SectionContainer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollReveal } from "@/components/motion/ScrollReveal";

const tiles = [
  { icon: Package, label: "Active bookings", value: "0" },
  { icon: Wallet, label: "Pilgrim Wallet balance", value: "$0.00" },
  { icon: FileCheck, label: "Visa applications", value: "0" },
  { icon: Bot, label: "AI Concierge chats", value: "0" },
];

/**
 * Pilgrim/B2B dashboard placeholder. Real data will come from the API once
 * accounts and bookings exist — this establishes the layout/shell only.
 */
export default function Dashboard() {
  return (
    <SectionContainer>
      <ScrollReveal>
        <h1 className="text-3xl font-bold tracking-tight">Your dashboard</h1>
        <p className="mt-2 text-muted-foreground">
          A placeholder overview — booking, wallet, and concierge data will appear here once
          accounts are connected.
        </p>
      </ScrollReveal>
      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {tiles.map((tile, index) => (
          <ScrollReveal key={tile.label} delay={index * 0.05}>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {tile.label}
                </CardTitle>
                <tile.icon className="h-4 w-4 text-primary" />
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold">{tile.value}</p>
              </CardContent>
            </Card>
          </ScrollReveal>
        ))}
      </div>
    </SectionContainer>
  );
}
