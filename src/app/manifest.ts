import type { MetadataRoute } from "next";
export default function manifest(): MetadataRoute.Manifest {
    return {
        id: "kio-app-v1",
        name: "KIO",
        short_name: "KIO",
        description: "AI-powered hiring and evaluation platform",
        start_url: "/",
        scope: "/",
        display: "standalone",
        orientation: "portrait",
        theme_color: "#6C2BD9",
        background_color: "#ffffff",
        prefer_related_applications: false,
        icons: [
            { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
            { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
        ],
        shortcuts: [
            {
                name: "Dashboard",
                url: "/company/dashboard",
                icons: [{ src: "/icons/icon-512.png", sizes: "512x512" }],
            },
        ],
    };
}