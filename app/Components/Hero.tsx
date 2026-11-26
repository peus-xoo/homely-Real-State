import PropertyCarousel from "./PropertyCarousel";

export default function Hero({ slides }: { slides: any[] }) {
    return (
        <section id="home">
            <PropertyCarousel slides={slides} />
        </section>
    );
}
