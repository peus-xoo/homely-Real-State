// The LISTS of things (properties, blog posts, testimonials, FAQs, hero slides).
// Each one becomes a full Add / Edit / Delete page in the admin automatically.
// To add a column: add it in Supabase, add a field here, use it in the component.
import type { Field } from "./siteConfig";

export type Resource = {
    label: string;
    table: string;
    titleField: string;          // which field to show as the name in the list
    imageField?: string;         // which field to show as thumbnail
    order: [string, boolean];    // [column, ascending]
    fields: Field[];
};

const f = (name: string, label: string, type: Field["type"] = "text", def?: string): Field => ({ name, label, type, def });

export const RESOURCES: Record<string, Resource> = {
    listings: {
        label: "Properties", table: "listings", titleField: "name", imageField: "image", order: ["created_at", false],
        fields: [f("name", "Name"), f("address", "Address"), f("price", "Price", "number"), f("image", "Image", "image"),
            f("beds", "Bedrooms", "number"), f("baths", "Bathrooms", "number"), f("area", "Area (m²)", "number"),
            f("description", "Description", "textarea")],
    },
    posts: {
        label: "Blog posts", table: "posts", titleField: "title", imageField: "image", order: ["created_at", false],
        fields: [f("title", "Title"), f("tag", "Tag (example: Tips)"), f("image", "Image", "image"),
            f("excerpt", "Short summary", "textarea"), f("content", "Full article", "textarea"), f("author", "Author", "text", "Admin")],
    },
    testimonials: {
        label: "Testimonials", table: "testimonials", titleField: "name", imageField: "image", order: ["sort_order", true],
        fields: [f("name", "Name"), f("status", "Status (Buyer, Homeowner...)"), f("text", "Review", "textarea"),
            f("image", "Photo", "image"), f("sort_order", "Order (1 shows first)", "number")],
    },
    faqs: {
        label: "FAQs", table: "faqs", titleField: "question", order: ["sort_order", true],
        fields: [f("question", "Question"), f("answer", "Answer", "textarea"), f("sort_order", "Order (1 shows first)", "number")],
    },
    slides: {
        label: "Hero slides", table: "slides", titleField: "title", imageField: "image", order: ["sort_order", true],
        fields: [f("location", "Location"), f("title", "Title (new line = new line on site)", "textarea"), f("image", "Background image", "image"),
            f("stat_beds", "Bedrooms text (4 Bedrooms)"), f("stat_baths", "Bathrooms text (4 Bathrooms)"),
            f("stat_feature", "Feature text (Parking Space)"), f("feature_icon", "Feature icon", "image", "/Pool.jpg"),
            f("price", "Price (0 = hide)", "number"), f("sort_order", "Order (1 shows first)", "number")],
    },
};
