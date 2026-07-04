import { Hero } from "@/components/landing/hero"
import { Comparison } from "@/components/landing/comparison"
import { Features } from "@/components/landing/features"
import { Channels } from "@/components/landing/channels"
import { Cta } from "@/components/landing/cta"

export default function HomePage() {
  return (
    <>
      <Hero />
      <Comparison />
      <Features />
      <Channels />
      <Cta />
    </>
  )
}
