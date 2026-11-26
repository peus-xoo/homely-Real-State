// Page frame for inner pages (property detail, blog): dark top band for the Header + Footer.
import Header from "@/app/Components/Header";
import Footer from "@/app/Components/footer";
import { getContent } from "@/lib/data";

export default async function Shell({ children }: { children: React.ReactNode }) {
    const c = await getContent();
    return (
        <>
            <div className="relative h-24 bg-[#172023] md:h-28"><Header /></div>
            <main className="container-x section-y font-['Bricolage_Grotesque'] text-black">{children}</main>
            <Footer c={c.footer} />
        </>
    );
}
