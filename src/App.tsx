import { Navbar1 } from "@/components/ui/navbar-1"
import { SplineScene } from "@/components/ui/splite"
import { Card } from "@/components/ui/card"
import { Spotlight } from "@/components/ui/spotlight"
import { EvervaultCard, Icon } from "@/components/ui/evervault-card"
import { Feature108 } from "@/components/blocks/shadcnblocks-com-feature108"
import { LogoCloud } from "@/components/ui/logo-cloud-2"
import { TestimonialsColumn } from "@/components/ui/testimonials-columns-1"
import { WorldMap } from "@/components/ui/world-map"
import { FaqsSection } from "@/components/ui/faqs-1"
import { Badge } from "@/components/ui/badge"
import { motion } from "motion/react"

const testimonials = [
  {
    text: "Within 90 days VEYRON ONE completed over 40,000 parts transfers on our line. Injury rate dropped 34%. We've ordered 12 more units.",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
    name: "Marcus Chen",
    role: "VP of Operations, Pacific Auto Manufacturing",
  },
  {
    text: "Night shift staffing was our biggest operational risk. VEYRON now runs three warehouse zones from 10pm to 6am, seven days a week. ROI in under 18 months.",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
    name: "Sarah Okonkwo",
    role: "Director of Logistics, MetroFulfillment",
  },
  {
    text: "The VEYRON HOME unit allowed two of our eldercare residents to live more independently. The staff love it — it handles the physical tasks they shouldn't be doing anyway.",
    image: "https://randomuser.me/api/portraits/men/61.jpg",
    name: "Dr. James Hartwell",
    role: "Chief of Operations, Lakefield Medical Center",
  },
  {
    text: "We walked VEYRON through the same doors our workers use. It was running production tasks on day three. Zero facility changes.",
    image: "https://randomuser.me/api/portraits/women/29.jpg",
    name: "Priya Nair",
    role: "Head of Automation, GlobalParts Co.",
  },
  {
    text: "VEYRON loaded 12,000 battery cells in two weeks. Zero errors. I stopped being skeptical on day four.",
    image: "https://randomuser.me/api/portraits/men/14.jpg",
    name: "Tom Buczko",
    role: "Plant Manager, TriState Assembly",
  },
  {
    text: "VeyronMind™ adapted to German-language instructions with no retraining. That told us everything about the quality of the AI.",
    image: "https://randomuser.me/api/portraits/women/53.jpg",
    name: "Lena Brandt",
    role: "COO, Nordex Fulfillment GmbH",
  },
  {
    text: "The RaaS subscription made the decision simple. No large capital outlay — just a line item that pays for itself every quarter.",
    image: "https://randomuser.me/api/portraits/men/47.jpg",
    name: "Raj Patel",
    role: "Founder, Velocity Industrial",
  },
  {
    text: "VEYRON now operates three zones that previously required Level B PPE. Zero human chemical exposure. Our OSHA record has never been cleaner.",
    image: "https://randomuser.me/api/portraits/women/38.jpg",
    name: "Angela Torres",
    role: "Safety Officer, Meridian Chemicals",
  },
  {
    text: "We use VEYRON as our internal reference platform. The fleet learning architecture is genuinely best-in-class — nothing else comes close.",
    image: "https://randomuser.me/api/portraits/men/22.jpg",
    name: "David Kimura",
    role: "CTO, FlexLine Robotics",
  },
]

const firstColumn = testimonials.slice(0, 3)
const secondColumn = testimonials.slice(3, 6)
const thirdColumn = testimonials.slice(6, 9)

const specs = [
  { value: "43", label: "Degrees of Freedom" },
  { value: "22", label: "DoF Per Hand" },
  { value: "280", label: "Tactile Sensors" },
  { value: "10h", label: "Battery Runtime" },
  { value: "25 kg", label: "Carry Capacity" },
  { value: "800T", label: "AI Compute (TOPS)" },
  { value: "<28 dB", label: "Operating Noise" },
  { value: "72 hr", label: "Avg. Deployment Time" },
]

function App() {
  return (
    <div className="min-h-screen bg-background">

      {/* Navbar */}
      <Navbar1 />

      {/* Hero — Spline 3D Scene */}
      <section className="px-4 pb-24 pt-4">
        <Card className="w-full h-[520px] bg-black/[0.96] relative overflow-hidden max-w-6xl mx-auto">
          <Spotlight
            className="-top-40 left-0 md:left-60 md:-top-20"
            fill="white"
          />
          <div className="flex h-full">
            {/* Left — copy */}
            <div className="flex-1 p-8 relative z-10 flex flex-col justify-center">
              <p className="text-xs font-semibold tracking-widest text-orange-400 uppercase mb-3">
                Veyron Robotics
              </p>
              <h1 className="text-4xl md:text-5xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-neutral-50 to-neutral-400">
                VEYRON ONE
              </h1>
              <p className="mt-1 text-sm font-medium text-neutral-500 tracking-wide">
                Built Human. Built Better.
              </p>
              <p className="mt-4 text-neutral-400 max-w-sm text-sm leading-relaxed">
                A general-purpose humanoid robot that works wherever humans work —
                no infrastructure changes, no engineers, no limits.
              </p>

              {/* Stat strip */}
              <div className="mt-6 grid grid-cols-3 gap-3 max-w-xs">
                {[
                  { n: "43 DoF", l: "Full body" },
                  { n: "10 hr", l: "Runtime" },
                  { n: "$49.9K", l: "Starting at" },
                ].map(({ n, l }) => (
                  <div key={l} className="flex flex-col">
                    <span className="text-neutral-100 font-bold text-base">{n}</span>
                    <span className="text-neutral-500 text-xs">{l}</span>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex gap-3">
                <a
                  href="#"
                  className="inline-flex items-center justify-center px-5 py-2 text-sm text-white bg-orange-500 rounded-full hover:bg-orange-600 transition-colors font-medium"
                >
                  Request a Demo
                </a>
                <a
                  href="#"
                  className="inline-flex items-center justify-center px-5 py-2 text-sm text-neutral-300 border border-neutral-700 rounded-full hover:border-neutral-500 transition-colors"
                >
                  View Specs
                </a>
              </div>
            </div>

            {/* Right — 3D scene */}
            <div className="flex-1 relative">
              <SplineScene
                scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
                className="w-full h-full"
              />
            </div>
          </div>
        </Card>
      </section>

      {/* Specs Showcase */}
      <section className="py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col lg:flex-row items-center gap-16">

            {/* Left — heading + spec grid */}
            <div className="flex-1 flex flex-col gap-8">
              <div>
                <Badge variant="outline" className="mb-4">Specifications</Badge>
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
                  Engineered to the last degree.
                </h2>
                <p className="text-muted-foreground mt-3 max-w-md text-sm leading-relaxed">
                  Every number is a deliberate design choice. From fingertip torque to ambient noise,
                  VEYRON ONE is built to perform alongside people — not replace them.
                </p>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {specs.map(({ value, label }) => (
                  <div key={label} className="flex flex-col gap-1 p-4 rounded-xl border border-border bg-muted/30">
                    <span className="text-xl font-bold tracking-tight">{value}</span>
                    <span className="text-xs text-muted-foreground">{label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right — interactive card */}
            <div className="flex-shrink-0">
              <div className="border border-border flex flex-col items-start w-72 p-4 relative h-80">
                <Icon className="absolute h-6 w-6 -top-3 -left-3 text-foreground" />
                <Icon className="absolute h-6 w-6 -bottom-3 -left-3 text-foreground" />
                <Icon className="absolute h-6 w-6 -top-3 -right-3 text-foreground" />
                <Icon className="absolute h-6 w-6 -bottom-3 -right-3 text-foreground" />
                <EvervaultCard text="VEYRON" />
                <p className="text-foreground mt-4 text-xs font-light">
                  22 DoF · 280 tactile sensors · force-controlled
                </p>
                <p className="text-xs border border-border font-light rounded-full mt-3 text-foreground px-2 py-0.5">
                  Hover to explore
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Features — Tabbed */}
      <Feature108 />

      {/* Technology Partners */}
      <section className="py-24 px-4">
        <div className="max-w-3xl mx-auto flex flex-col items-center">
          <div className="flex flex-col items-center text-center mb-10">
            <Badge variant="outline" className="mb-4">Technology Partners</Badge>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
              Built on the best stack in AI.
            </h2>
            <p className="text-muted-foreground mt-3 max-w-sm text-sm">
              VEYRON ONE runs on the same platforms powering the world's most advanced AI and robotics systems.
            </p>
          </div>
          <LogoCloud />
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            viewport={{ once: true }}
            className="flex flex-col items-center text-center mb-10"
          >
            <Badge variant="outline" className="mb-4">Customer Stories</Badge>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
              From the factory floor.
            </h2>
            <p className="text-muted-foreground mt-3 max-w-sm text-sm">
              Plant managers, logistics directors, and founders on what VEYRON ONE actually delivers.
            </p>
          </motion.div>

          <div className="flex justify-center gap-6 [mask-image:linear-gradient(to_bottom,transparent,black_25%,black_75%,transparent)] max-h-[740px] overflow-hidden">
            <TestimonialsColumn testimonials={firstColumn} duration={15} />
            <TestimonialsColumn testimonials={secondColumn} className="hidden md:block" duration={19} />
            <TestimonialsColumn testimonials={thirdColumn} className="hidden lg:block" duration={17} />
          </div>
        </div>
      </section>

      {/* World Map */}
      <section className="py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10">
            <Badge variant="outline" className="mb-4">Global Deployments</Badge>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
              Operating on{" "}
              <span className="text-muted-foreground">
                {"5 continents.".split("").map((char, idx) => (
                  <motion.span
                    key={idx}
                    className="inline-block"
                    initial={{ x: -10, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ duration: 0.5, delay: idx * 0.04 }}
                  >
                    {char === " " ? "\u00A0" : char}
                  </motion.span>
                ))}
              </span>
            </h2>
            <p className="text-muted-foreground mt-3 max-w-xl mx-auto text-sm">
              From automotive plants in Detroit and Stuttgart to logistics hubs in Singapore and São Paulo —
              VEYRON scales with the businesses that depend on it.
            </p>
          </div>
          <WorldMap
            dots={[
              {
                // Detroit → Stuttgart (automotive manufacturing corridor)
                start: { lat: 42.3314, lng: -83.0458 },
                end: { lat: 48.7758, lng: 9.1829 },
              },
              {
                // Los Angeles → Tokyo (logistics & consumer)
                start: { lat: 34.0522, lng: -118.2437 },
                end: { lat: 35.6762, lng: 139.6503 },
              },
              {
                // Chicago → London (industrial distribution)
                start: { lat: 41.8781, lng: -87.6298 },
                end: { lat: 51.5074, lng: -0.1278 },
              },
              {
                // Seoul → Singapore (Asia-Pacific manufacturing)
                start: { lat: 37.5665, lng: 126.978 },
                end: { lat: 1.3521, lng: 103.8198 },
              },
              {
                // Houston → Dubai (energy & industrial)
                start: { lat: 29.7604, lng: -95.3698 },
                end: { lat: 25.2048, lng: 55.2708 },
              },
              {
                // Toronto → São Paulo (Americas expansion)
                start: { lat: 43.6532, lng: -79.3832 },
                end: { lat: -23.5505, lng: -46.6333 },
              },
            ]}
          />
        </div>
      </section>

      {/* FAQs */}
      <FaqsSection />

    </div>
  )
}

export default App
