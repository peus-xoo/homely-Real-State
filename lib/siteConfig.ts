// ALL the one-off texts/images of the website (headings, footer, etc.).
// Each field has a default (your original text). Admin -> Site content lets you change them.
// To make a NEW text editable: add a field here, then use c.yourFieldName in the component.
export type FieldType = "text" | "textarea" | "number" | "image";
export type Field = { name: string; label: string; type?: FieldType; def?: string };

const f = (name: string, label: string, def = "", type: FieldType = "text"): Field => ({ name, label, type, def });

export const SECTIONS: Record<string, { label: string; fields: Field[] }> = {
    showcase: {
        label: "Categories section",
        fields: [
            f("eyebrow", "Small title", "Categories"),
            f("heading", "Heading", "Explore best properties with expert services.", "textarea"),
            f("text", "Text", "Discover a diverse range of premium properties, from luxurious apartments to spacious villas, tailored to your needs.", "textarea"),
            f("button", "Button text", "View details"),
            f("img_top", "Top image", "/First.jpg", "image"),
            f("img_big", "Large image", "/Second.jpg", "image"),
            f("big_title", "Large image title", "Luxury villas"),
            f("big_text", "Large image text", "Experience elegance and comfort with our exclusive luxury villas, designed for sophisticated living.", "textarea"),
            f("img_3", "Tall image 1", "/third.jpg", "image"),
            f("img_4", "Tall image 2", "/forth.jpg", "image"),
        ],
    },
    properties: {
        label: "Properties section heading",
        fields: [
            f("eyebrow", "Small title", "Properties"),
            f("heading", "Heading", "Discover inspiring designed homes."),
            f("text", "Text", "Curated homes where elegance, style, and comfort unite.", "textarea"),
        ],
    },
    featured: {
        label: "Featured property",
        fields: [
            f("image1", "Slider image 1", "/image-22.jpg", "image"),
            f("image2", "Slider image 2", "/image-1.jpg", "image"),
            f("image3", "Slider image 3", "/image-11.jpg", "image"),
            f("image4", "Slider image 4", "/image-4.jpg", "image"),
            f("title", "Title", "Modern Luxe Villa"),
            f("address", "Address", "20 S Aurora Ave, Miami"),
            f("description", "Description", "Experience luxury living at Modern Luxe Villa, located at 20 S Aurora Ave, Miami. Priced at $1,650,500, this 560 ft² smart home offers 4 bedrooms, 3 bathrooms, and spacious living areas. Enjoy energy efficiency, natural light, security systems, outdoor spaces, and 2 bar areas—perfect for 8+ guests. Built in 2025.", "textarea"),
            f("f1_title", "Feature 1 title", "Poolside bliss"),
            f("f1_text", "Feature 1 text", "One of the few homes in the area with a private pool."),
            f("f2_title", "Feature 2 title", "Smart home access"),
            f("f2_text", "Feature 2 text", "Easily check yourself in with a modern keypad system."),
            f("f3_title", "Feature 3 title", "Energy efficient"),
            f("f3_text", "Feature 3 text", "Built in 2025 with sustainable and smart-home features."),
            f("button", "Button text", "Get in touch"),
            f("price", "Price", "$1,650,500"),
            f("price_note", "Price note", "Discounted price"),
        ],
    },
    testimonials: {
        label: "Testimonials heading",
        fields: [f("eyebrow", "Small title", "Testimonials"), f("heading", "Heading", "What our clients say")],
    },
    blog: {
        label: "Blog section heading",
        fields: [
            f("eyebrow", "Small title", "Blog"),
            f("heading", "Heading", "Real estate insights"),
            f("text", "Text", "Stay ahead in the property market with expert advice and updates", "textarea"),
            f("button", "Button text", "View all articles"),
        ],
    },
    charms: {
        label: "Big banner (Why us)",
        fields: [
            f("image", "Image", "/why-us.jpg", "image"),
            f("heading", "Heading", "Enter a realm where exquisite design and timeless luxury come together.", "textarea"),
            f("button", "Button text", "Contact us"),
        ],
    },
    faq: {
        label: "FAQ section",
        fields: [
            f("eyebrow", "Small title", "FAQs"),
            f("heading", "Heading", "Everything about Homely"),
            f("text", "Text", "We know that buying, selling, or investing in real estate can be overwhelming. Here are some frequently asked questions to help guide you through the process.", "textarea"),
            f("image1", "Image 1", "/image62.jpg", "image"),
            f("image2", "Image 2 (tall)", "/image65.jpg", "image"),
            f("image3", "Image 3", "/image63.jpg", "image"),
        ],
    },
    footer: {
        label: "Footer",
        fields: [
            f("newsletter_text", "Newsletter text", "Stay updated with the latest news, promotions, and exclusive offers.", "textarea"),
            f("newsletter_note", "Newsletter small note", "By subscribing, you agree to receive our promotional emails. You can unsubscribe at any time.", "textarea"),
            f("cta_heading", "Big heading", "Begin your path to success—contact us today.", "textarea"),
            f("cta_button", "Button text", "Get in touch"),
            f("x_url", "X (Twitter) link", "https://x.com"),
            f("facebook_url", "Facebook link", "https://facebook.com"),
            f("instagram_url", "Instagram link", "https://instagram.com"),
            f("copyright", "Copyright text", "© 2026 Homely"),
        ],
    },
};
