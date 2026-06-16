export interface CategorySubcategory {
  label: string;
  href: string;
}

export interface CategoryGroup {
  label: string;
  href: string;
  subcategories: CategorySubcategory[];
}

export const mainCategories = [
  { label: "Tous", value: "Tous", href: "/catalogue" },
  { label: "Mobilier", value: "Mobilier", href: "/catalogue?cat=Mobilier" },
  { label: "Éclairage", value: "Éclairage", href: "/catalogue?cat=Éclairage" },
  { label: "Décoration", value: "Décoration", href: "/catalogue?cat=Décoration" },
  { label: "Rangement", value: "Rangement", href: "/catalogue?cat=Rangement" },
  { label: "Accessoires", value: "Accessoires", href: "/catalogue?cat=Accessoires" },
] as const;

export const megaMenuCategories: CategoryGroup[] = [
  {
    label: "Mobilier",
    href: "/catalogue?cat=Mobilier",
    subcategories: [
      { label: "Tables", href: "/catalogue?cat=Mobilier&sub=Tables" },
      { label: "Sièges", href: "/catalogue?cat=Mobilier&sub=Sièges" },
      { label: "Consoles", href: "/catalogue?cat=Mobilier&sub=Consoles" },
      { label: "Rangements", href: "/catalogue?cat=Mobilier&sub=Rangements" },
    ],
  },
  {
    label: "Éclairage",
    href: "/catalogue?cat=Éclairage",
    subcategories: [
      { label: "Suspensions", href: "/catalogue?cat=Éclairage&sub=Suspensions" },
      { label: "Lampes de bureau", href: "/catalogue?cat=Éclairage&sub=Lampes de bureau" },
      { label: "Appliques", href: "/catalogue?cat=Éclairage&sub=Appliques" },
    ],
  },
  {
    label: "Décoration",
    href: "/catalogue?cat=Décoration",
    subcategories: [
      { label: "Céramique", href: "/catalogue?cat=Décoration&sub=Céramique" },
      { label: "Textile", href: "/catalogue?cat=Décoration&sub=Textile" },
      { label: "Miroirs", href: "/catalogue?cat=Décoration&sub=Miroirs" },
      { label: "Accessoires muraux", href: "/catalogue?cat=Décoration&sub=Accessoires muraux" },
    ],
  },
  {
    label: "Rangement",
    href: "/catalogue?cat=Rangement",
    subcategories: [
      { label: "Étagères", href: "/catalogue?cat=Rangement&sub=Étagères" },
      { label: "Caissons", href: "/catalogue?cat=Rangement&sub=Caissons" },
      { label: "Panneaux", href: "/catalogue?cat=Rangement&sub=Panneaux" },
    ],
  },
  {
    label: "Accessoires",
    href: "/catalogue?cat=Accessoires",
    subcategories: [
      { label: "Organisation", href: "/catalogue?cat=Accessoires&sub=Organisation" },
    ],
  },
];
