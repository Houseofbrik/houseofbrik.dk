import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
    const entries: MetadataRoute.Sitemap = [
        {
            url: "https://www.houseofbrik.dk",
            lastModified: new Date(),
            changeFrequency: "weekly",
            priority: 1,
        },
        {
            url: "https://www.houseofbrik.dk/velkommen",
            lastModified: new Date(),
            changeFrequency: "monthly",
            priority: 0.8,
        },
        {
            url: "https://www.houseofbrik.dk/foer-dit-besoeg",
            lastModified: new Date(),
            changeFrequency: "monthly",
            priority: 0.8,
        },
        {
            url: "https://www.houseofbrik.dk/menu",
            lastModified: new Date(),
            changeFrequency: "weekly",
            priority: 0.9,
        },
        {
            url: "https://www.houseofbrik.dk/kontakt",
            lastModified: new Date(),
            changeFrequency: "monthly",
            priority: 0.8,
        },
        {
            url: "https://www.houseofbrik.dk/events",
            lastModified: new Date(),
            changeFrequency: "monthly",
            priority: 0.8,
        },
    ];

    const translations: Record<string, string> = {
    "https://www.houseofbrik.dk": "https://www.houseofbrik.dk/en",
    "https://www.houseofbrik.dk/velkommen": "https://www.houseofbrik.dk/en/welcome",
    "https://www.houseofbrik.dk/foer-dit-besoeg": "https://www.houseofbrik.dk/en/before-your-visit",
    "https://www.houseofbrik.dk/menu": "https://www.houseofbrik.dk/en/menu",
    "https://www.houseofbrik.dk/kontakt": "https://www.houseofbrik.dk/en/contact",
    "https://www.houseofbrik.dk/events": "https://www.houseofbrik.dk/en/events"
};

    return entries.flatMap((entry) => {
        const english = translations[entry.url];
        if (!english) return [entry];

        const alternates = {
            languages: {
                da: entry.url,
                en: english,
                "x-default": entry.url
            }
        };

        return [
            { ...entry, alternates },
            { ...entry, url: english, alternates }
        ];
    });
}
