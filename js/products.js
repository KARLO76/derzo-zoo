// Catalogue partagé par toutes les pages.
// PRIX FICTIFS (démo) : à remplacer par les vrais prix du vendeur.
// Descriptions et états rédigés d'après les photos : à faire vérifier par le vendeur.
// photos : les photos d'une même pièce, la première sert de vignette.
// variantId : identifiant numérique de la variante Shopify de la pièce
//   (fiche produit Shopify > variante > nombre à la fin de l'URL).
// shopDomain : domaine exact de la boutique, au format BOUTIQUE.myshopify.com.
// Tant que shopDomain ou un variantId manque, le bouton « Payer » du panier reste
// désactivé et propose de réserver en message privé sur Instagram.
{ // block scope: keeps photo/catalogue out of the global scope
const photo = (src, w = 999, h = 1333) => Object.freeze({ src, w, h });

const catalogue = {
  speedy: {
    ref: 'DZ-001',
    name: 'Speedy',
    material: 'Toile Monogram',
    price: 490,
    photos: [photo('img/speedy.jpg'), photo('img/speedy-2.jpg'), photo('img/speedy-3.jpg')],
    description: 'Le sac de ville par excellence. Forme bowling souple, deux anses en cuir naturel et fermeture à glissière, avec son cadenas.',
    condition: 'Bon état vintage. Toile propre, cuir naturel patiné couleur miel.',
  },
  alma: {
    ref: 'DZ-002',
    name: 'Alma',
    material: 'Toile Monogram',
    price: 560,
    photos: [photo('img/alma.jpg'), photo('img/alma-2.jpg'), photo('img/alma-3.jpg')],
    description: 'Silhouette architecturale et base structurée. Deux anses en cuir naturel, cadenas et clés, fermeture à double curseur.',
    condition: 'Bon état vintage. Cuir patiné, base en cuir avec traces d\'usage.',
  },
  keepall: {
    ref: 'DZ-003',
    name: 'Keepall grand format',
    material: 'Toile Monogram',
    price: 520,
    photos: [photo('img/keepall.jpg', 720, 842), photo('img/keepall-2.jpg'), photo('img/keepall-3.jpg')],
    description: 'Le sac de voyage souple, assez grand pour un week-end. Anses en cuir naturel et porte-nom d\'origine.',
    condition: 'Bon état vintage. Toile souple, cuir patiné, porte-nom présent.',
  },
  bandouliere: {
    ref: 'DZ-004',
    name: 'Keepall Bandoulière',
    material: 'Toile Monogram',
    price: 690,
    photos: [photo('img/bandouliere.jpg', 1240, 1333), photo('img/bandouliere-2.jpg'), photo('img/bandouliere-3.jpg')],
    description: 'Le Keepall avec sa bandoulière amovible en cuir, pour le porter à la main ou à l\'épaule.',
    condition: 'Bon état vintage. Bandoulière et porte-nom présents, cuir patiné.',
  },
  'keepall-2': {
    ref: 'DZ-005',
    name: 'Keepall',
    material: 'Toile Monogram',
    price: 540,
    photos: [photo('img/hero.jpg', 1500, 2000), photo('img/band.jpg', 1499, 2000), photo('img/keepall45-2.jpg')],
    description: 'Un Keepall au format pratique, pour la cabine ou la salle de sport. Anses et sangles en cuir naturel.',
    condition: 'Bon état vintage. Cuir naturel patiné, toile en bon état.',
  },
  papillon: {
    ref: 'DZ-006',
    name: 'Mini pochette Papillon',
    material: 'Toile Monogram',
    price: 320,
    photos: [photo('img/papillon.jpg'), photo('img/papillon-2.jpg')],
    description: 'Petite pochette cylindrique avec sa chaîne dorée, à porter seule ou en accessoire.',
    condition: 'Bon état vintage. Chaîne présente.',
  },
  saumur: {
    ref: 'DZ-007',
    name: 'Saumur',
    material: 'Toile Monogram',
    price: 450,
    photos: [photo('img/saumur.jpg'), photo('img/saumur-2.jpg')],
    description: 'Le sac besace d\'inspiration équestre, avec ses pattes de bandoulière rivetées.',
    condition: 'État vintage. Usure visible sur un coin en cuir (voir photo).',
  },
};

window.DERZO = Object.freeze({
  shopDomain: '',
  instagram: 'https://www.instagram.com/derzo_zoo/',
  products: Object.freeze(Object.fromEntries(Object.entries(catalogue).map(([k, v]) =>
    [k, Object.freeze({ ...v, photos: Object.freeze(v.photos), variantId: v.variantId || '' })]))),
  getProduct: (id) => (id && Object.hasOwn(window.DERZO.products, id) ? window.DERZO.products[id] : null),
  formatPrice: (n) => new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(n),
});
}
