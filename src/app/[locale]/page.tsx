import { HeroSection } from '@/components/home/HeroSection'
import { MissionStatement } from '@/components/home/MissionStatement'
import { PillarsOverview } from '@/components/home/PillarsOverview'
import { LatestNews } from '@/components/home/LatestNews'
import { PartnershipCTA } from '@/components/home/PartnershipCTA'

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <MissionStatement />
      <PillarsOverview />
      <LatestNews />
      <PartnershipCTA />
    </>
  )
}
