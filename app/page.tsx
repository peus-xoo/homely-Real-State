import Header from "@/app/Components/Header";
import Hero from "@/app/Components/Hero";
import PropertiesShowcase from "@/app/Components/PropertiesShowcase";
import Properties from "@/app/Components/Properties";
import SlideProperty from "@/app/Components/SlideProperty";
import Testimonials from "@/app/Components/Testimonials";
import Insights from "@/app/Components/Insights";
import Charms from "@/app/Components/Charms";
import FAQ from "@/app/Components/Faq";
import Footer from "@/app/Components/footer";
import { getContent, getList } from "@/lib/data";
import { Suspense } from "react";

export default function Home() {
    return (
        <Suspense fallback={<div className="h-svh bg-[#172023]"/>}>
            <HomeContent/>
        </Suspense>
    );
}

async function HomeContent() {
    const [c, slides, listings, testimonials, posts, faqs] = await Promise.all([
        getContent(), getList("slides"), getList("listings"),
        getList("testimonials"), getList("posts"), getList("faqs"),
    ]);

    return (
        <>
            <div className="relative">
                <Header/>
                <Hero slides={slides}/>
            </div>

            <main>
                <PropertiesShowcase c={c.showcase}/>
                <Properties c={c.properties} items={listings.slice(0, 6)}/>
                <SlideProperty c={c.featured}/>
                <Testimonials c={c.testimonials} items={testimonials}/>
                <Insights c={c.blog} posts={posts.slice(0, 3)}/>
                <Charms c={c.charms}/>
                <FAQ c={c.faq} items={faqs}/>
            </main>

            <Footer c={c.footer}/>
        </>
    );
}