export interface BrandConfig {
    name: string;
    tagline: string;
    logoText: string;
    logoImage?: string;
}

export interface SeoConfig {
    title: string;
    description: string;
}

export interface NavItem {
    label: string;
    href: string;
}

export interface CtaButton {
    label: string;
    href: string;
}

export interface HeroSection {
    title: string;
    subtitle: string;
    primaryCta: CtaButton;
    secondaryCta: CtaButton;
    trustBadge?: string;
    image?: string;
}

export interface AuthorityItem {
    label: string;
    value: string;
}

export interface AuthoritySection {
    headline: string;
    items: AuthorityItem[];
}

export interface ServiceItem {
    title: string;
    description: string;
    priceFrom: string;
    image?: string;
}

export interface ServicesSection {
    headline: string;
    subtitle: string;
    items: ServiceItem[];
}

export interface DifferentialItem {
    title: string;
    description: string;
    image?: string;
}

export interface DifferentialsSection {
    headline: string;
    items: DifferentialItem[];
    image?: string;
}

export interface TestimonialItem {
    name: string;
    role: string;
    quote: string;
    avatar?: string;
}

export interface TestimonialsSection {
    enabled: boolean;
    headline: string;
    items: TestimonialItem[];
}

export interface FinalCtaSection {
    headline: string;
    subtitle: string;
    button: CtaButton;
    backgroundImage?: string;
}

export interface ContactChannel {
    label: string;
    href: string;
}

export interface ContactSection {
    headline: string;
    subtitle: string;
    whatsapp: ContactChannel;
    email: ContactChannel;
    form: {
        nameLabel: string;
        emailLabel: string;
        messageLabel: string;
        submitLabel: string;
        successMessage: string;
    }
}

export interface FooterSection {
    note: string;
}

export interface ContentConfig {
    brand: BrandConfig;
    seo: SeoConfig;
    nav: NavItem[];
    hero: HeroSection;
    authority: AuthoritySection;
    services: ServicesSection;
    differentials: DifferentialsSection;
    testimonials: TestimonialsSection;
    finalCta: FinalCtaSection;
    contact: ContactSection;
    footer: FooterSection;
}
