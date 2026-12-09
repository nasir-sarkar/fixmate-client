import { CategoryIndex, WhyUs } from "@/components/home/categories-why-us"
import { FeaturedServices } from "@/components/home/featured-services"
import { HeroSection } from "@/components/home/hero-section"
import { HowItWorks } from "@/components/home/how-it-works"

export default function HomePage() {
    return (
        <>
            <HeroSection />
            <CategoryIndex />
            <FeaturedServices />
            <HowItWorks />
            <WhyUs />
        </>
    )
}
