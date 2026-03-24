import { Tabs, TabsContent, TabsList, TabsTrigger } from "@radix-ui/react-tabs";
import { Building2, BrainCircuit, Hand } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface TabContent {
  badge: string;
  title: string;
  description: string;
  buttonText: string;
  imageSrc: string;
  imageAlt: string;
}

interface Tab {
  value: string;
  icon: React.ReactNode;
  label: string;
  content: TabContent;
}

interface Feature108Props {
  badge?: string;
  heading?: string;
  description?: string;
  tabs?: Tab[];
}

const Feature108 = ({
  badge = "VEYRON ONE",
  heading = "One Robot. Infinite Applications.",
  description = "Engineered for the places humans work — with the intelligence to keep getting better.",
  tabs = [
    {
      value: "tab-1",
      icon: <Hand className="h-auto w-4 shrink-0" />,
      label: "Human-Level Dexterity",
      content: {
        badge: "22 DoF Hands",
        title: "Hands that actually work.",
        description:
          "VEYRON ONE's 22 degrees-of-freedom hands pair 280 tactile pressure sensors with force-controlled fingertips — handling fragile components, circuit boards, and 55 lb payloads without a single reprogram. If a human can pick it up, VEYRON is learning to do the same.",
        buttonText: "See Manipulation Demo",
        imageSrc:
          "https://shadcnblocks.com/images/block/placeholder-dark-1.svg",
        imageAlt: "VEYRON ONE dexterous hands demonstration",
      },
    },
    {
      value: "tab-2",
      icon: <BrainCircuit className="h-auto w-4 shrink-0" />,
      label: "VeyronMind™ AI",
      content: {
        badge: "Vision-Language-Action",
        title: "Teach it once. Deploy it everywhere.",
        description:
          "VeyronMind™ is our onboard Vision-Language-Action model. Give VEYRON a task in plain English, demonstrate it on video once, and it replicates across your entire fleet via over-the-air update. No robotics engineers. No custom programming. Just results.",
        buttonText: "Explore VeyronMind™",
        imageSrc:
          "https://shadcnblocks.com/images/block/placeholder-dark-2.svg",
        imageAlt: "VeyronMind AI system interface",
      },
    },
    {
      value: "tab-3",
      icon: <Building2 className="h-auto w-4 shrink-0" />,
      label: "Zero Infrastructure Changes",
      content: {
        badge: "Deploy in 72 Hours",
        title: "Walk it in. Put it to work.",
        description:
          "VEYRON fits through standard doors, navigates stairs, uses existing tools, and operates on your current assembly lines — no conveyors, no safety cages, no facility redesign. Most customers are running production tasks within 72 hours of delivery.",
        buttonText: "See Deployment Guide",
        imageSrc:
          "https://shadcnblocks.com/images/block/placeholder-dark-3.svg",
        imageAlt: "VEYRON ONE deployed in factory floor",
      },
    },
  ],
}: Feature108Props) => {
  return (
    <section className="py-24 px-4">
      <div className="container mx-auto">
        <div className="flex flex-col items-center gap-4 text-center">
          <Badge variant="outline">{badge}</Badge>
          <h2 className="max-w-2xl text-3xl font-bold tracking-tight md:text-4xl">
            {heading}
          </h2>
          <p className="text-muted-foreground max-w-md">{description}</p>
        </div>
        <Tabs defaultValue={tabs[0].value} className="mt-8">
          <TabsList className="container flex flex-col items-center justify-center gap-4 sm:flex-row md:gap-10">
            {tabs.map((tab) => (
              <TabsTrigger
                key={tab.value}
                value={tab.value}
                className="flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-muted-foreground data-[state=active]:bg-muted data-[state=active]:text-primary"
              >
                {tab.icon} {tab.label}
              </TabsTrigger>
            ))}
          </TabsList>
          <div className="mx-auto mt-8 max-w-screen-xl rounded-2xl bg-muted/70 p-6 lg:p-16">
            {tabs.map((tab) => (
              <TabsContent
                key={tab.value}
                value={tab.value}
                className="grid place-items-center gap-20 lg:grid-cols-2 lg:gap-10"
              >
                <div className="flex flex-col gap-5">
                  <Badge variant="outline" className="w-fit bg-background">
                    {tab.content.badge}
                  </Badge>
                  <h3 className="text-3xl font-semibold lg:text-5xl">
                    {tab.content.title}
                  </h3>
                  <p className="text-muted-foreground lg:text-lg">
                    {tab.content.description}
                  </p>
                  <Button className="mt-2.5 w-fit gap-2" size="lg">
                    {tab.content.buttonText}
                  </Button>
                </div>
                <img
                  src={tab.content.imageSrc}
                  alt={tab.content.imageAlt}
                  className="rounded-xl"
                />
              </TabsContent>
            ))}
          </div>
        </Tabs>
      </div>
    </section>
  );
};

export { Feature108 };
