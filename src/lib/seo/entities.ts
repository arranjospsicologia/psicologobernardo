// src/lib/seo/entities.ts
// Nós mínimos das entidades principais (pessoa, consultório, site) para
// incluir em cada página. O Google não junta @id entre páginas diferentes,
// então cada página precisa trazer ao menos nome/url destas entidades.
import { schemaIds, siteProfile, siteSameAs } from "$lib/data/siteProfile";

export const PERSON_JOB_TITLE = "Psicólogo Clínico";
export const ORGANIZATION_TYPE = ["ProfessionalService", "LocalBusiness"];
export const PERSON_IMAGE = `${siteProfile.siteUrl}/images/sobre/bernardo-profissional.webp`;

export const vitoriaCity = {
    "@type": "City",
    name: "Vitória",
    containedInPlace: {
        "@type": "State",
        name: "Espírito Santo",
        alternateName: "ES",
    },
};

export const crpIdentifier = {
    "@type": "PropertyValue",
    propertyID: "CRP",
    value: siteProfile.crp.replace(/^CRP\s*/, ""),
};

export function personNode() {
    return {
        "@type": "Person",
        "@id": schemaIds.person,
        name: siteProfile.personName,
        url: `${siteProfile.siteUrl}/sobre/`,
        image: PERSON_IMAGE,
        jobTitle: PERSON_JOB_TITLE,
    };
}

/** Perfis externos da pessoa (sem a ficha do Google Maps, que é do consultório). */
export const personSameAs = [
    siteProfile.externalLinks.instagram,
    siteProfile.externalLinks.facebook,
    siteProfile.externalLinks.doctoralia,
];

export const crpCredential = {
    "@type": "EducationalOccupationalCredential",
    name: "Registro no Conselho Regional de Psicologia – 16ª Região (ES)",
    credentialCategory: "Registro profissional",
    identifier: crpIdentifier,
    recognizedBy: {
        "@type": "Organization",
        name: "Conselho Regional de Psicologia da 16ª Região",
        alternateName: "CRP-16",
        url: "https://crp16.org.br",
    },
};

/** Pessoa completa: usada na home e em /sobre/. */
export function personFullNode(extra: Record<string, unknown> = {}) {
    return {
        ...personNode(),
        alternateName: siteProfile.fullName,
        identifier: crpIdentifier,
        hasCredential: crpCredential,
        worksFor: { "@id": schemaIds.organization },
        sameAs: personSameAs,
        ...extra,
    };
}

export const postalAddress = {
    "@type": "PostalAddress",
    streetAddress: `${siteProfile.address.streetAddress}, ${siteProfile.address.extendedAddress}`,
    addressLocality: siteProfile.address.city,
    addressRegion: siteProfile.address.state,
    postalCode: siteProfile.address.postalCode,
    addressCountry: siteProfile.address.country,
};

export const openingHoursSpecification = [
    {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
            "https://schema.org/Monday",
            "https://schema.org/Tuesday",
            "https://schema.org/Wednesday",
            "https://schema.org/Thursday",
            "https://schema.org/Friday",
        ],
        opens: siteProfile.hours.opens,
        closes: siteProfile.hours.closes,
    },
];

export function organizationNode() {
    return {
        "@type": ORGANIZATION_TYPE,
        "@id": schemaIds.organization,
        name: siteProfile.clinicalBrandName,
        url: `${siteProfile.siteUrl}/`,
        telephone: siteProfile.phoneHref.replace("tel:", ""),
        logo: {
            "@type": "ImageObject",
            url: siteProfile.logoUrl,
        },
    };
}

export function websiteNode() {
    return {
        "@type": "WebSite",
        "@id": schemaIds.website,
        url: `${siteProfile.siteUrl}/`,
        name: siteProfile.siteName,
        inLanguage: "pt-BR",
        publisher: { "@id": schemaIds.organization },
    };
}

/** Consultório completo (NAP, horário, mapa): home e páginas de localização. */
export function organizationFullNode() {
    return {
        ...organizationNode(),
        description: siteProfile.description,
        image: [
            siteProfile.ogImageUrl,
            `${siteProfile.siteUrl}/images/hero/hero-600x800.webp`,
        ],
        email: siteProfile.officialEmail,
        priceRange: "$$",
        currenciesAccepted: "BRL",
        paymentAccepted: "Dinheiro, Transferência Bancária, PIX",
        hasMap: siteProfile.externalLinks.googleMapsPlace,
        geo: {
            "@type": "GeoCoordinates",
            latitude: siteProfile.coordinates.latitude,
            longitude: siteProfile.coordinates.longitude,
        },
        address: postalAddress,
        areaServed: [vitoriaCity, { "@type": "Country", name: "Brasil" }],
        openingHoursSpecification,
        contactPoint: [
            {
                "@type": "ContactPoint",
                contactType: "appointments",
                telephone: siteProfile.phoneHref.replace("tel:", ""),
                email: siteProfile.officialEmail,
                availableLanguage: ["pt-BR"],
            },
        ],
        sameAs: [...siteSameAs],
        founder: { "@id": schemaIds.person },
    };
}

/** Os três nós de entidade, para concatenar num @graph. */
export function entityNodes() {
    return [websiteNode(), organizationNode(), personNode()];
}

