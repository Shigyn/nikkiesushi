// ===================================================================
//  Nikkie Sushi — les informations de l'etablissement (LocWeb, 2026-10-14)
//  Sources : fiche Google, Instagram @nikkie_sushi, Midi Libre du
//  29/05/2026, annuaire des entreprises (SIRET).
// ===================================================================

export const ENTREPRISE = {
  nom: 'Nikkie Sushi',
  raison: 'SAS NIKKIE SUSHI',
  siret: '995 338 555 00023',
  slogan: 'Cuisine nikkei, l’art du Japon et du Pérou',
  tel: '07 50 65 01 24',
  telLien: '+33750650124',
  email: 'nikkiesushi@gmail.com',
  rue: '1 bis rue Porte Olivier',
  lieu: 'place de la Madeleine',
  codePostal: '34500',
  ville: 'Béziers',
  geo: { lat: 43.3443014, lng: 3.2123651 },
  // cid releve sur la fiche Google (ludocid) : ouvre la fiche exacte.
  maps: 'https://maps.google.com/?cid=8935567473499944027',
  instagram: 'https://www.instagram.com/nikkie_sushi/',
  facebook: 'https://www.facebook.com/profile.php?id=61575464975115',
  tiktok: 'https://www.tiktok.com/@nikkie.sushi',
  note: '5,0',
  nbAvis: 102,
  ouverture: '2026-05-17',
  couverts: 12,
};

// Horaires, un tableau par jour (0 = dimanche). Minutes depuis minuit.
// Fiche Google : 12:00-14:30 et 18:45-22:00, ferme le mercredi.
const SERVICES = [[720, 870], [1125, 1320]];
export const HORAIRES = [SERVICES, SERVICES, SERVICES, [], SERVICES, SERVICES, SERVICES];
export const HORAIRES_TEXTE = [
  ['Lundi', '12h – 14h30 · 18h45 – 22h'],
  ['Mardi', '12h – 14h30 · 18h45 – 22h'],
  ['Mercredi', 'Fermé'],
  ['Jeudi', '12h – 14h30 · 18h45 – 22h'],
  ['Vendredi', '12h – 14h30 · 18h45 – 22h'],
  ['Samedi', '12h – 14h30 · 18h45 – 22h'],
  ['Dimanche', '12h – 14h30 · 18h45 – 22h'],
];
export const HORAIRES_SCHEMA = [
  { jours: ['Monday', 'Tuesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], de: '12:00', a: '14:30' },
  { jours: ['Monday', 'Tuesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], de: '18:45', a: '22:00' },
];

// La commande en ligne. `paiement` :
//   'apercu'    -> rien ne part ; le dernier bouton explique ce qui se passera
//   'sur_place' -> commande envoyee, reglee a la livraison ou au retrait
//   'stripe'    -> paiement par carte avant envoi en cuisine
export const COMMANDE = {
  paiement: 'apercu',
  // Rokib, 22/10 : 45 min pour une commande (1 h pour la Nikki Box, champ `attente`
  // du plat), pas de livraison le lundi, commandes ouvertes des 10 h POUR LA JOURNEE.
  // Rokib, 02/11 : livraison coupee en attendant la grille des villes et villages
  // (retirer `suspendue` pour la rouvrir) ; carte en ligne a partir de 30 EUR.
  carteMinimum: 30,
  // Nicolas, 19/11 : grille ENVI Livraison par zone, minimum 30 EUR en livraison.
  // Pas de livraison offerte (Nicolas, 19/11 : on suit le tableau). Zones 6 et 7 : commande speciale, par telephone.
  // Beziers : chemins ruraux de la liste `cheminsZone1` en zone 1, les autres en zone 2.
  livraison: {
    // Pas de livraison avant cette heure (parade de Noel, 20/12). Passee, elle n'a plus d'effet.
    // 31/12 (Nicolas, 13 h 30) : aucune livraison de la journee ; reprise automatique a minuit.
    depuis: '2027-01-01T00:00:00+01:00',
    suspendue: false, minimum: 30, delaiMin: 45, joursSans: [1], servicesSans: [[0, 'midi']],
    cheminRural: 'Béziers – chemin rural',
    cheminsZone1: [1, 2, 3, 12, 13, 18, 19, 21, 22, 29, 31, 53, 93, 94, 96, 100, 101, 102, 103, 104, 105, 106, 114, 123, 136, 137, 145, 156],
    zones: [
      { z: 1, prix: 3, lieux: ['Béziers'] },
      { z: 2, prix: 3, lieux: ['Béziers – Montimas', 'Boujan', 'Corneilhan', 'Lignan', 'Maraussan', 'Sauvian', 'Villeneuve-lès-Béziers'] },
      { z: 3, prix: 6, lieux: ['Béziers – Golf', 'Bassan', 'Cers', 'Colombiers', 'Lespignan', 'Lieuran', 'Maureilhan', 'Montady', 'Pailhès', 'Sérignan'] },
      { z: 4, prix: 9, lieux: ['Thézan-lès-Béziers', 'Cazouls', 'Coulobres', 'Espondeilhan', 'Murviel', 'Poilhès', 'Portiragnes', 'Puimisson', 'Puissalicon', 'Servian', 'Saint-Geniès', 'Valras', 'Vendres'] },
      { z: 5, prix: 12, lieux: ['Alignan', 'Abeilhan', 'Autignac', 'Bessan', 'Capestang', 'Cazedarnes', 'Cessenon', 'Magalas', 'Montblanc', 'Nissan', 'Portiragnes-Plage', 'Pouzolles', 'Puisserguier', 'Saint-Thibéry', 'Vias'] },
      { z: 6, prix: 18, speciale: true, lieux: ['Agde', 'Aumes', 'Cap-d’Agde', 'Caux', 'Creissan', 'Cruzy', 'Cuxac-d’Aude', 'Florensac', 'Gabian', 'Laurens', 'Marseillan', 'Narbonne', 'Neffiès', 'Pézenas', 'Quarante', 'Roujan', 'Saint-Chinian'] },
      { z: 7, prix: 26, speciale: true, lieux: ['Aspiran', 'Barau', 'Bédarieux', 'Berlou', 'Carrières', 'Ginestas', 'Hérépian', 'Lamalou', 'Montagnac', 'Pinet', 'Roquebrun', 'Vieussan'] },
    ],
  },
  retrait: { delaiMin: 45 },
  ouvertureCommandes: 600,
  // Fermetures exceptionnelles affichees par le site. A enregistrer AUSSI dans l'espace pro
  // (Fermetures) : c'est la base qui fait refuser la commande par le serveur.
  fermetures: [{ du: '2026-12-24T17:00:00+01:00', au: '2026-12-26T00:00:00+01:00' }],
  // Carte courte (Nicolas, 28/12) : entre `du` et `au`, seuls ces plats se commandent en ligne.
  // Le site cache le reste et le serveur (ns-commande, a redeployer) refuse. `categories` : prises en entier.
  // `annonceDes` : a partir de quand le bandeau previent. Passe `au`, tout s'efface seul.
  carteCourte: {
    annonceDes: '2026-12-28T00:00:00+01:00', du: '2026-12-31T00:00:00+01:00', au: '2027-01-01T00:00:00+01:00',
    plats: ['nikkie-salmon', 'duo-box', 'nikki-box'], categories: ['entrees'],
    refus: 'Pour le réveillon, la carte est réduite à la Nikki Box, la Duo Box, le Nikkie Salmon et aux accompagnements.',
    avant: '<b>Jeudi 31 décembre, midi et soir, carte réduite.</b> En raison d’un très grand nombre de commandes, seuls nos trois plateaux (Nikki Box, Duo Box, Nikkie Salmon) et les accompagnements sont disponibles. Merci de votre compréhension !',
    jour: '<b>Aujourd’hui, pas de livraison : à emporter uniquement, carte réduite.</b> En raison d’un très grand nombre de commandes, seuls nos trois plateaux (Nikki Box, Duo Box, Nikkie Salmon) et les accompagnements sont disponibles. Merci de votre compréhension !',
    titre: 'Pour le réveillon, on va à l’essentiel',
    texte: 'Vous êtes très nombreux à commander aujourd’hui, merci ! En raison de ces fortes commandes, la carte est réduite toute la journée, midi et soir : la Nikki Box, la Duo Box, le Nikkie Salmon et tous nos accompagnements. Moins de recettes, mais du poisson frais et des rouleaux préparés à la minute pour tout le monde. La carte complète revient juste après.',
    signature: 'Belle fin d’année, toute l’équipe de Nikkie Sushi',
  },
  pas: 30, // creneaux de 30 min (Nicolas, 27/12)
};

// Extraits d'avis Google reels (fiche Nikkie Sushi), raccourcis.
export const AVIS = [
  { auteur: 'gabi 34', texte: 'Des assiettes généreuses, pleines de goût, avec des produits de qualité et une vraie attention aux détails. On sent la passion en cuisine.' },
  { auteur: 'Luana G.', texte: 'Un accueil très chaleureux de Laura et une cuisine raffinée, avec un mélange de saveurs exceptionnel préparé avec soin.' },
  { auteur: 'Barrden B., Local Guide', texte: 'Déjà trois fois. Très bon rapport qualité-prix. Les commandes sont préparées sur le moment, ce qui garantit la fraîcheur.' },
];

export const FAQ = [
  { q: 'C’est quoi, la cuisine nikkei ?', a: 'Une cuisine née au Pérou à la fin du XIXe siècle, quand des Japonais émigrés ont adapté leurs recettes aux produits locaux : piment péruvien à la place du wasabi, citron vert, mangue, maïs. On la retrouve dans nos sushis nikkei, nos ceviches et nos tacos.' },
  { q: 'Livrez-vous à domicile ?', a: 'Oui, à Béziers et dans les villages autour, pendant nos services du midi et du soir (sauf le lundi et le dimanche midi), à partir de 30 € de commande. Commandez en ligne, choisissez votre créneau, et nous vous livrons.' },
  { q: 'Comment payer ma commande ?', a: 'En ligne par carte bancaire à partir de 30 € de commande, sur une page de paiement sécurisée. À emporter, vous pouvez aussi régler au comptoir, en espèces ou par carte. En livraison, c’est en ligne ou en espèces au livreur : il n’a pas de terminal de carte. Votre commande part en cuisine dès qu’elle est payée ou validée.' },
  { q: 'Faut-il réserver pour manger sur place ?', a: 'C’est conseillé : la salle compte douze couverts, plus la terrasse sur la place de la Madeleine. Les réservations se font par téléphone au 07 50 65 01 24.' },
  { q: 'Avez-vous des plats végétariens ?', a: 'Oui : Veggie Box, poke veggie, california veggie, spring rolls veggie, maki avocat cheese, guacamole et edamame.' },
  { q: 'Et les allergènes ?', a: 'La liste des allergènes de chaque plat est disponible au restaurant et par téléphone. N’hésitez pas à préciser une allergie dans le commentaire de votre commande.' },
];

export const FAQ_LIVRAISON = [
  { q: 'Où livrez-vous ?', a: 'À Béziers et dans une soixantaine de communes autour, de Sérignan à Vias. Le prix de la livraison dépend de la commune : 3 € à Béziers, de 3 € à 12 € dans les communes autour. Vous le voyez avant de valider. Plus loin (Agde, Pézenas, Narbonne, Bédarieux…), appelez-nous pour une commande spéciale.' },
  { q: 'Y a-t-il un minimum de commande ?', a: 'Oui, 30 € pour la livraison. Il n’y a pas de minimum pour une commande à emporter.' },
  { q: 'Combien de temps faut-il compter ?', a: 'Nous préparons tout à la minute. Comptez environ 45 minutes en livraison, 20 minutes à emporter, un peu plus le vendredi et le samedi soir. Vous pouvez aussi choisir votre créneau de 30 minutes.' },
  { q: 'Puis-je commander à l’avance ?', a: 'Oui. Même quand le restaurant est fermé, vous pouvez commander pour le prochain service et choisir le créneau qui vous arrange.' },
  { q: 'Comment payer ?', a: 'En ligne par carte bancaire au moment de commander, ou en espèces au livreur. Il n’a pas de terminal de carte : si vous payez en espèces, prévoyez l’appoint si possible.' },
];

// Petit bandeau en haut de toutes les pages. Il disparait tout seul a l'heure « jusqua ».
export const ANNONCE = {
  texte: 'Fermé du 24 décembre à 17 h au 25 décembre inclus. Réouverture samedi 26 décembre à midi. Joyeux Noël !',
  jusqua: '2026-12-26T00:00:00+01:00',
};
