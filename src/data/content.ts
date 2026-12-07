// Tout le contenu du site est ici. Modifie, puis : git add . && git commit -m "maj" && git push

// Pour une image placée dans public/photos/ : img("/photos/mon-image.jpg")
export const img = (p: string) => (process.env.NEXT_PUBLIC_BASE ?? "") + p;

export const content = {
  // Ta photo (idéalement détourée, format carré). Exemple : photo: img("/photos/jb.jpg")
   profile: { photo: img("/photos/jb.jpg") },

  about: {
    lead: "Technicien agronome en nutrition et transformation alimentaire & développeur web",
    more: "De l'atelier de transformation à l'éditeur de code, j'ai appris à produire, transformer, puis construire. J'applique aujourd'hui cette double expertise à des projets concrets, avec la rigueur du terrain et la logique du développeur.",
  },

  skills: {
    agro: [
      { name: "Transformation alimentaire", summary: "De la matière première au produit fini",
        items: ["Transformation du soja", "Hygiène et qualité (HACCP)"] },
      { name: "Agro-écologie et fertilité", summary: "Nourrir les sols, valoriser les déchets",
        items: ["Engrais naturels", "Compostage"] },
      { name: "Nutrition et formulation", summary: "Équilibrer pour l'animal comme pour l'humain",
        items: ["Bases de nutrition", "Formulation de rations"] },
    ],
    dev: [
      { name: "Développement web", summary: "Des interfaces modernes, rapides et soignées",
        items: ["HTML, CSS, JavaScript", "React, Next.js, TypeScript", "Animations et 3D"] },
    ],
  },

  // Parcours : affiché en petit, grandes lignes seulement
  journey: [
    { tag: "Formation", title: "Bac professionnel en agronomie (DEAT)", text: "Nutrition et transformation alimentaire" },
    { tag: "Université", title: "Études universitaires", text: "Sciences agronomiques (cursus non terminé)" },
    { tag: "Métier", title: "Technicien agronome", text: "Nutrition et transformation alimentaire" },
    { tag: "Stage", title: "Stagiaire à Songhai", text: "Centre agro-écologique" },
    { tag: "Emploi", title: "Agent de production à la GDIZ", text: "Transformation du soja" },
    { tag: "Télétravail", title: "Communication et commercial", text: "Agence de vente à distance" },
    { tag: "Numérique", title: "Formation en développement web", text: "Lancement de mes projets" },
  ],

  experiences: [
    { kind: "Stage", title: "Stagiaire", org: "Centre agro-écologique Songhai", points: [
      "Fabrication de provende et pisciculture",
      "Production d'engrais organiques et de compost, dans une logique agro-écologique",
    ]},
    { kind: "Emploi", title: "Agent de production (temps partiel)", org: "GDIZ, secteur du soja", points: [
      "Participation aux opérations de transformation du soja en milieu industriel",
    ]},
    { kind: "Télétravail", title: "Communication et commercial", org: "Agence de vente de produits et services", points: [
      "Communication et vente de produits et de services à distance",
      "Travail en autonomie, en environnement entièrement à distance",
    ]},
  ],

  projects: [
    { tag: "Application mobile", status: "En cours de développement", title: "Agri-Track",
      text: "Application native Android, avec une version iOS, qui met en relation les grands acteurs du secteur agricole et agro-industriel.",
      tech: ["Android natif", "iOS", "Agriculture", "Agro-industrie"],
      links: [] as { label: string; href: string }[] },
    { tag: "Plateforme e-commerce", status: "", title: "MyShopNetBJ",
      text: "Plateforme de création de boutiques en ligne et d'e-commerce. Un site vitrine présente le projet et permet de télécharger l'application ou d'accéder directement à la plateforme sur le web.",
      tech: ["E-commerce", "Web", "Application"],
      links: [
        { label: "La plateforme", href: "https://www.mynetbj.shop/" },
        { label: "Le site vitrine", href: "https://get.mynetbj.shop/" },
      ]},
    { tag: "Boutique en ligne", status: "", title: "Pull-Up Azur",
      text: "Boutique en ligne de la marque de produits nettoyants Pull-Up Azur.",
      tech: ["E-commerce", "Marque"],
      links: [{ label: "Voir la boutique", href: "https://pullupazur.store/" }]},
  ],

  // image: "" = emplacement vide. Exemple : image: img("/photos/poules.jpg")
  gallery: [
    { title: "Élevage avicole", image: "" },
    { title: "Ferme familiale", image: "" },
    { title: "Compost et engrais", image: "" },
  ],

  contact: {
    email: "dadajeanbaptistemahou@gmail.com",
    github: "https://github.com/JBGhost0",
    whatsapp: [
      { label: "01 60 20 69 59", href: "https://wa.me/2290160206959" },
      { label: "01 52 60 49 80", href: "https://wa.me/2290152604980" },
    ],
  },
};
