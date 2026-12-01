/**
 * Contenu français (fr-BE) — autocardour.be
 * Dans les textes, {{cle}} est remplacé par l'URL de la page correspondante.
 * Ne rien affirmer ici sur l'entreprise qui n'ait été confirmé (adresse,
 * tarifs, flotte, agréments, horaires, avis clients).
 */
export default {
  code: 'fr',
  lang: 'fr-BE',
  ogLocale: 'fr_BE',
  domain: 'https://autocardour.be',
  email: 'info@autocardour.be',

  ui: {
    langName: 'Français',
    home: 'Accueil',
    skip: 'Aller au contenu',
    menu: 'Menu',
    mainNav: 'Navigation principale',
    breadcrumb: 'Fil d’Ariane',
    quote: 'Demander un devis',
    more: 'En savoir plus',
    faq: 'Questions fréquentes',
    related: 'À lire aussi',
    callUs: 'Réservations et devis par téléphone',
    footerAbout: 'Location d’autocar avec chauffeur et transport de groupes au départ de Dour, Blaugies, Wihéries et Élouges, dans le Hainaut.',
  },

  nav: ['coach', 'groups', 'schools', 'airport', 'contact'],

  footer: [
    ['Autocar', ['coach', 'groups', 'schools', 'business', 'events', 'festival']],
    ['Transferts', ['airport', 'stations', 'mons', 'brussels', 'valenciennes', 'chauffeur']],
    ['Dour', ['hainaut', 'guide', 'contact', 'privacy']],
  ],

  form: {
    name: 'devis',
    title: 'Demandez votre devis',
    intro: 'Décrivez votre trajet : date, lieu de prise en charge, destination et nombre de passagers. Nous revenons vers vous par e-mail avec une proposition adaptée.',
    mailLabel: 'Vous préférez nous appeler ou nous écrire ?',
    hp: 'Ne pas remplir ce champ',
    submit: 'Envoyer ma demande',
    note: 'Les informations envoyées servent uniquement à répondre à votre demande. Voir notre <a href="{{privacy}}">politique de confidentialité</a>.',
    fields: {
      name: 'Nom',
      email: 'E-mail',
      phone: 'Téléphone (facultatif)',
      date: 'Date du trajet',
      from: 'Lieu de départ',
      fromPh: 'ex. Dour, Élouges…',
      to: 'Destination',
      toPh: 'ex. aéroport de Charleroi',
      pax: 'Nombre de passagers',
      message: 'Précisions utiles (horaires, bagages, retour…)',
    },
  },

  pages: {
    /* ------------------------------------------------------------ */
    home: {
      slug: '',
      nav: 'Accueil',
      title: 'Location autocar avec chauffeur à Dour (7370) – AutoCar Dour',
      desc: 'Location d’autocar avec chauffeur à Dour et dans le Hainaut : excursions de groupe, voyages scolaires, transferts aéroport, mariages, entreprises. Devis par e-mail.',
      eyebrow: 'Dour · 7370 · Hainaut',
      h1: 'Location d’autocar avec chauffeur à Dour',
      lead: 'Excursion d’un club, voyage scolaire, sortie d’entreprise, invités d’un mariage ou groupe à conduire à l’aéroport : AutoCar Dour transporte votre groupe au départ de Dour et du Hainaut, chauffeur compris, sur devis.',
      img: 'coach',
      imgAlt: 'Autocar sur une route de campagne du Hainaut, avec un village et un terril boisé à l’horizon',
      sections: [
        {
          h2: 'Votre autocar avec chauffeur, au départ de Dour',
          html: `<p>Déplacer un groupe demande de l’organisation : un point de rendez-vous, un horaire tenu, un véhicule adapté et un chauffeur qui connaît la route. C’est le métier d’AutoCar Dour. Vous nous décrivez votre sortie ; nous vous proposons un <a href="{{coach}}">autocar avec chauffeur</a> pour la réaliser.</p>
<p>Nos demandes viennent d’écoles, de clubs sportifs, d’associations, de comités des fêtes, d’entreprises et de familles qui organisent un événement. Au départ de Dour, d’Élouges, de Wihéries, de Blaugies ou des communes voisines du Borinage et des Hauts-Pays, le groupe est pris en charge à l’adresse convenue et déposé à destination — en Belgique comme dans le nord de la France.</p>
<p>Chaque demande est traitée individuellement. Il n’y a ni grille tarifaire automatique ni formule imposée : le devis tient compte du nombre de passagers, de la distance, de la durée de mise à disposition et des horaires.</p>`,
        },
        {
          h2: 'Pour quels déplacements louer un autocar ?',
          lead: 'Les demandes les plus courantes au départ de Dour et du Hainaut.',
          cards: ['coach', 'groups', 'schools', 'airport', 'events', 'business'],
        },
        {
          h2: 'Comment se passe une demande ?',
          steps: [
            ['Vous décrivez votre sortie', 'Via le <a href="{{contact}}">formulaire de devis</a> ou par e-mail : date, horaires, lieu de départ, destination, nombre de passagers et programme de la journée.'],
            ['Vous recevez une proposition', 'Nous vous répondons par e-mail avec les conditions du trajet et son prix. Vous êtes libre d’accepter, d’ajuster ou de décliner.'],
            ['Le trajet est confirmé', 'Une fois la proposition acceptée, l’heure et le lieu de prise en charge sont confirmés par écrit.'],
          ],
        },
        {
          h2: 'Dour, Blaugies, Wihéries, Élouges… et au-delà',
          html: `<p>Notre zone de départ naturelle couvre les quatre localités de l’entité de Dour (code postal 7370) et les communes voisines du Borinage et des Hauts-Pays. Les destinations, elles, vont bien au-delà : <a href="{{mons}}">Mons</a>, <a href="{{brussels}}">Bruxelles</a>, la côte, les parcs de loisirs ou, de l’autre côté de la frontière, <a href="{{valenciennes}}">Valenciennes</a> et Lille.</p>
<p>Pour savoir si votre commune est concernée, consultez la page <a href="{{hainaut}}">location d’autocar dans le Hainaut</a>. Et si vous venez à Dour pour la première fois, notre page <a href="{{guide}}">Découvrir Dour</a> présente les lieux à connaître, du terril Saint-Antoine au RAVeL des Hauts-Pays.</p>`,
        },
        {
          h2: 'Et pour quelques passagers seulement ?',
          html: `<p>Tous les déplacements ne justifient pas un autocar. Pour une personne ou une petite famille qui doit rejoindre une gare, un aéroport ou un rendez-vous, voyez notre page <a href="{{chauffeur}}">chauffeur privé à Dour</a>.</p>`,
        },
      ],
      faq: [
        ['Comment louer un autocar avec AutoCar Dour ?', 'Envoyez votre demande via le <a href="{{contact}}">formulaire de devis</a> ou par e-mail à info@autocardour.be. Indiquez la date, les horaires, le lieu de départ, la destination et le nombre de passagers : vous recevrez une proposition par e-mail.'],
        ['Quel est le prix de la location d’un autocar avec chauffeur ?', 'Nous ne publions pas de grille tarifaire. Le devis dépend du nombre de passagers, de la distance, de la durée de mise à disposition et des horaires. Le prix vous est communiqué avant toute confirmation.'],
        ['Pour combien de personnes ?', 'Indiquez le nombre exact de passagers, accompagnateurs compris : la proposition est établie en fonction de la taille de votre groupe.'],
        ['Desservez-vous uniquement Dour ?', 'Dour, Blaugies, Wihéries et Élouges constituent notre zone de départ principale, mais les demandes au départ des communes voisines du Hainaut sont également étudiées.'],
      ],
    },

    /* ------------------------------------------------------------ */
    coach: {
      slug: 'location-autocar-avec-chauffeur',
      nav: 'Location autocar',
      card: 'Aller simple, aller-retour ou mise à disposition à la journée : le fonctionnement et ce qui fait le prix.',
      service: 'Location d’autocar avec chauffeur',
      title: 'Louer un autocar avec chauffeur : devis, prix et conseils',
      desc: 'Comment louer un autocar avec chauffeur au départ de Dour et du Hainaut : formules, éléments du prix, temps de conduite du chauffeur, préparation du devis.',
      eyebrow: 'Autocar + chauffeur',
      h1: 'Location d’autocar avec chauffeur : comment ça se passe',
      lead: 'Vous réservez le véhicule et son chauffeur professionnel pour votre groupe. Voici ce que comprend la location, ce qui en détermine le prix et comment préparer une demande de devis efficace.',
      img: 'volvo',
      imgAlt: 'Autocar Volvo moderne avec chauffeur sur une avenue de Bruxelles, avec la Grand-Place et l’Atomium en arrière-plan',
      sections: [
        {
          h2: 'Ce que comprend la location',
          html: `<p>Louer un autocar avec chauffeur, c’est réserver à la fois un véhicule et le professionnel qui le conduit. Vous n’avez rien à gérer côté conduite : itinéraire, stationnement et respect des temps de repos relèvent du chauffeur. Votre rôle est de définir le programme et de réunir votre groupe à l’heure.</p>
<p>Selon votre sortie, plusieurs formules sont possibles :</p>
<ul>
<li><strong>le transfert simple</strong> : un aller d’un point A à un point B, par exemple de Dour vers un <a href="{{airport}}">aéroport</a> ;</li>
<li><strong>l’aller-retour</strong> : dépose le matin, reprise le soir, l’autocar ne restant pas sur place entre les deux ;</li>
<li><strong>la mise à disposition</strong> : l’autocar et le chauffeur accompagnent le groupe toute la journée et assurent les déplacements entre plusieurs étapes ;</li>
<li><strong>le voyage de plusieurs jours</strong>, à étudier au cas par cas.</li>
</ul>`,
        },
        {
          h2: 'Ce qui détermine le prix',
          html: `<p>Il n’existe pas de « prix au kilomètre » unique : un devis d’autocar combine plusieurs éléments.</p>
<ul>
<li><strong>La distance totale</strong>, y compris les trajets du véhicule à vide avant et après le service.</li>
<li><strong>La durée de mise à disposition</strong> : un aller-retour avec dépose et reprise n’est pas une journée complète avec le chauffeur sur place.</li>
<li><strong>Les horaires</strong> : un départ à l’aube ou un retour de nuit pèse sur l’organisation.</li>
<li><strong>Le nombre de jours</strong> et, pour un voyage de plusieurs jours, l’hébergement et les repas du chauffeur.</li>
<li><strong>Les frais liés à l’itinéraire</strong>, comme d’éventuels péages ou stationnements payants.</li>
</ul>
<p>Tous ces éléments sont détaillés dans le devis que vous recevez par e-mail. Vous connaissez ainsi le prix avant de confirmer.</p>`,
        },
        {
          h2: 'Les temps de conduite, à intégrer dès le départ',
          html: `<p>Les chauffeurs d’autocar sont soumis à la réglementation européenne sur les temps de conduite et de repos. En résumé, après quatre heures et demie de conduite, une pause de 45 minutes est obligatoire ; la durée de conduite journalière est en principe limitée à neuf heures, et un repos quotidien doit être respecté entre deux journées de travail.</p>
<p>Concrètement, cela compte surtout pour les longues journées : une excursion lointaine avec un aller et un retour dans la même journée peut nécessiter des pauses supplémentaires, un second chauffeur ou une nuit sur place. Décrivez votre programme complet dès la demande : nous vous indiquons s’il est réalisable tel quel ou ce qu’il faut adapter.</p>`,
        },
        {
          h2: 'Préparer une demande de devis',
          html: `<ul>
<li>la <strong>date</strong> et les <strong>horaires</strong> souhaités : départ, arrivée, retour ;</li>
<li>l’<strong>adresse de prise en charge</strong> — ou les différents points de ramassage ;</li>
<li>la <strong>destination</strong> et les éventuelles étapes ;</li>
<li>le <strong>nombre de passagers</strong>, accompagnateurs compris ;</li>
<li>les <strong>besoins particuliers</strong> : bagages volumineux, matériel, passagers à mobilité réduite.</li>
</ul>
<p>Pour une sortie scolaire, voyez aussi <a href="{{schools}}">voyages scolaires en autocar</a> ; pour un club ou une association, <a href="{{groups}}">excursions de groupe</a>.</p>`,
        },
      ],
      faq: [
        ['Peut-on louer un autocar sans chauffeur ?', 'Notre service est une location avec chauffeur : le véhicule est toujours conduit par un chauffeur professionnel.'],
        ['Le chauffeur peut-il rester avec le groupe toute la journée ?', 'Oui, c’est le principe de la mise à disposition. Décrivez le programme de la journée pour que le devis en tienne compte, temps de repos du chauffeur compris.'],
        ['Peut-on organiser un voyage de plusieurs jours ?', 'Ces demandes sont étudiées au cas par cas. L’hébergement et les repas du chauffeur font partie des éléments précisés dans le devis.'],
        ['Combien de temps à l’avance faut-il réserver un autocar ?', 'Le plus tôt possible, en particulier pour les samedis, les mois de mai et juin, très demandés pour les sorties scolaires et associatives, et la période du Dour Festival.'],
      ],
      related: ['groups', 'schools', 'hainaut'],
    },

    /* ------------------------------------------------------------ */
    groups: {
      slug: 'excursions-groupe-autocar',
      nav: 'Excursions de groupe',
      card: 'Clubs, associations, seniors, comités : une journée de sortie en autocar, sans que personne ne conduise.',
      service: 'Excursions de groupe en autocar au départ de Dour',
      title: 'Excursion en autocar au départ de Dour – clubs, associations',
      desc: 'Organisez une excursion de groupe en autocar au départ de Dour : clubs sportifs, associations, seniors, comités des fêtes. Idées de destinations et conseils.',
      eyebrow: 'Clubs · associations · comités',
      h1: 'Excursions de groupe en autocar au départ de Dour',
      lead: 'Un club de foot qui se déplace pour un tournoi, une amicale de pensionnés en sortie à la mer, un comité qui emmène ses membres au marché de Noël : tout le monde voyage ensemble, et personne ne prend le volant.',
      img: 'coach',
      imgAlt: 'Autocar sur une route de campagne du Hainaut, avec un village et un terril boisé à l’horizon',
      sections: [
        {
          h2: 'Qui organise des sorties en autocar ?',
          html: `<p>Dans une commune comme Dour, la vie associative est riche, et l’autocar reste le moyen le plus simple de faire voyager un groupe entier. Les demandes que nous recevons viennent notamment :</p>
<ul>
<li>des <strong>clubs sportifs</strong> : déplacements pour un match, un tournoi, un stage ou une compétition ;</li>
<li>des <strong>associations et amicales</strong> : sorties culturelles, voyages annuels, visites ;</li>
<li>des <strong>groupes de seniors</strong>, pour qui le confort et l’absence de correspondances comptent particulièrement ;</li>
<li>des <strong>comités des fêtes et mouvements de jeunesse</strong> ;</li>
<li>des <strong>familles</strong> qui réunissent leurs proches pour une grande occasion — voir aussi <a href="{{events}}">transport pour événements</a>.</li>
</ul>`,
        },
        {
          h2: 'Quelques idées de destinations au départ de Dour',
          html: `<p>Depuis l’ouest du Hainaut, de nombreuses destinations se font facilement dans la journée. À titre d’exemples :</p>
<h3>Dans le Hainaut</h3>
<p>Le parc animalier Pairi Daiza à Brugelette, le site minier du Grand-Hornu, le centre historique de <a href="{{mons}}">Mons</a>, le site charbonnier du Bois-du-Luc à La Louvière ou le PASS, parc d’aventures scientifiques à Frameries.</p>
<h3>En Belgique</h3>
<p><a href="{{brussels}}">Bruxelles</a> et ses musées, Bruges et Gand, la côte belge pour une journée à la mer, ou les Ardennes pour une sortie nature.</p>
<h3>En France voisine</h3>
<p><a href="{{valenciennes}}">Valenciennes</a>, Lille et ses marchés — notamment en période de Noël —, ou la côte d’Opale pour les groupes prêts à partir tôt.</p>
<p>Pour les destinations les plus éloignées, tenez compte des temps de conduite et de repos du chauffeur, expliqués sur la page <a href="{{coach}}">location d’autocar avec chauffeur</a>.</p>`,
        },
        {
          h2: 'Organiser la journée sans stress',
          html: `<ul>
<li><strong>Un ou plusieurs points de ramassage ?</strong> Un seul point de rendez-vous simplifie tout. Si des membres habitent Élouges, Wihéries ou Blaugies, plusieurs arrêts peuvent être prévus : indiquez-les dans la demande.</li>
<li><strong>Un horaire réaliste.</strong> Prévoyez le temps d’embarquement, les pauses et une marge pour le retour.</li>
<li><strong>Le nombre exact de participants</strong>, à confirmer quelques jours avant la sortie.</li>
<li><strong>Une personne de contact</strong> joignable le jour même, qui fait le lien avec le chauffeur.</li>
</ul>
<p>Votre sortie concerne une école ? La page <a href="{{schools}}">voyages scolaires en autocar</a> détaille les points spécifiques.</p>`,
        },
      ],
      faq: [
        ['Peut-on prévoir plusieurs arrêts pour prendre les participants ?', 'Oui. Listez les points de ramassage et le nombre de personnes à chaque arrêt : l’itinéraire et l’horaire de départ sont établis en conséquence.'],
        ['Le chauffeur reste-t-il sur place pendant la visite ?', 'Selon la formule choisie, l’autocar peut rester à disposition du groupe ou revenir à l’heure convenue. Précisez le programme de la journée dans votre demande.'],
        ['Travaillez-vous avec les parcs et sites cités ?', 'Non, ces destinations sont données à titre d’exemple. Les entrées et réservations sur place restent à la charge de l’organisateur.'],
      ],
      related: ['coach', 'schools', 'events'],
    },

    /* ------------------------------------------------------------ */
    schools: {
      slug: 'voyages-scolaires-autocar',
      nav: 'Voyages scolaires',
      card: 'Excursions pédagogiques, classes de dépaysement, activités sportives : le transport des élèves en autocar.',
      service: 'Transport scolaire en autocar au départ de Dour',
      title: 'Voyages scolaires en autocar – écoles de Dour et du Hainaut',
      desc: 'Transport en autocar pour les écoles de Dour et du Hainaut : excursions pédagogiques, classes de dépaysement, sorties sportives. Conseils et demande de devis.',
      eyebrow: 'Écoles · élèves · enseignants',
      h1: 'Voyages scolaires en autocar',
      lead: 'Une visite de musée, une journée au parc, un départ en classes de dépaysement : pour les écoles fondamentales et secondaires de la région, l’autocar avec chauffeur reste la solution de référence.',
      sections: [
        {
          h2: 'Les sorties scolaires les plus courantes',
          html: `<ul>
<li><strong>Les excursions pédagogiques d’une journée</strong> : musées, sites historiques, parcs scientifiques ;</li>
<li><strong>les classes de dépaysement</strong> — classes vertes, de mer ou de neige — avec un aller en début de séjour et un retour quelques jours plus tard ;</li>
<li><strong>les activités sportives</strong> : tournois interscolaires, journées sportives, sorties d’escalade ou de kayak ;</li>
<li><strong>les voyages de fin d’année</strong> et les sorties de rhétos.</li>
</ul>`,
        },
        {
          h2: 'Des destinations pédagogiques proches de Dour',
          html: `<p>La région offre de quoi nourrir bien des projets de classe, sans longues heures de route :</p>
<ul>
<li>le <strong>Grand-Hornu</strong> et le <strong>Bois-du-Luc</strong>, deux des quatre sites miniers majeurs de Wallonie inscrits au patrimoine mondial de l’Unesco — idéal pour aborder l’histoire du Borinage ;</li>
<li>le <strong>PASS</strong> à Frameries, parc consacré aux sciences ;</li>
<li><strong>Mons</strong>, son beffroi et ses musées — voir <a href="{{mons}}">transport Dour – Mons</a> ;</li>
<li>le <strong>Parc naturel des Hauts-Pays</strong>, tout proche, pour les sorties nature — présenté sur la page <a href="{{guide}}">Découvrir Dour</a> ;</li>
<li><a href="{{brussels}}">Bruxelles</a> et ses institutions, pour les élèves du secondaire.</li>
</ul>`,
        },
        {
          h2: 'Ce que l’école doit prévoir',
          html: `<ul>
<li>le <strong>nombre d’élèves et d’accompagnateurs</strong>, pour un véhicule adapté au groupe ;</li>
<li>l’<strong>horaire de la journée</strong>, en tenant compte des heures de cours et de l’accueil extrascolaire au retour ;</li>
<li>le <strong>lieu de départ</strong> : cour de l’école, parking ou arrêt proche ;</li>
<li>une <strong>liste des participants</strong> et un enseignant référent joignable le jour même ;</li>
<li>les <strong>besoins particuliers</strong>, notamment pour un élève à mobilité réduite.</li>
</ul>
<p>Le port de la ceinture de sécurité est obligatoire pour les passagers lorsque les sièges en sont équipés : un rappel aux élèves avant le départ est toujours utile.</p>
<p>Pour les règles générales de la location — formules, prix, temps de conduite —, voyez <a href="{{coach}}">location d’autocar avec chauffeur</a>.</p>`,
        },
      ],
      faq: [
        ['Faut-il réserver longtemps à l’avance pour un voyage scolaire ?', 'Oui, idéalement dès que la date est fixée. Les mois de mai et juin sont les plus chargés pour les sorties scolaires.'],
        ['Pouvez-vous établir un devis au nom de l’école ou du pouvoir organisateur ?', 'Oui. Indiquez dans votre demande les coordonnées de facturation et les références éventuelles demandées par l’école.'],
        ['Assurez-vous les classes de dépaysement de plusieurs jours ?', 'L’aller et le retour d’un séjour peuvent être réservés comme deux trajets distincts. Indiquez les deux dates, le lieu de séjour et le nombre de participants.'],
      ],
      related: ['coach', 'groups', 'guide'],
    },

    /* ------------------------------------------------------------ */
    chauffeur: {
      slug: 'chauffeur-prive-dour',
      nav: 'Chauffeur privé à Dour',
      card: 'Un trajet sur mesure pour vos déplacements privés : rendez-vous, visites, sorties, retours tardifs.',
      service: 'Chauffeur privé à Dour',
      title: 'Chauffeur privé à Dour – transport privé sur devis',
      desc: 'Besoin d’un chauffeur privé à Dour, Élouges, Wihéries ou Blaugies ? Trajets personnels organisés à l’avance, de porte à porte. Devis par e-mail.',
      eyebrow: 'Transport privé · 7370 Dour',
      h1: 'Chauffeur privé à Dour',
      lead: 'Un rendez-vous médical à Mons, une visite en famille, un restaurant à Blaugies ou un retour de soirée : faites-vous conduire de porte à porte, à l’heure convenue.',
      img: 'chauffeur',
      imgAlt: 'Chauffeur au volant d’une voiture',
      sections: [
        {
          h2: 'Le transport privé, concrètement',
          html: `<p>Faire appel à un chauffeur privé, c’est réserver un trajet à l’avance, pour vous seul ou pour votre groupe, avec une prise en charge à l’adresse de votre choix. Contrairement à un transport en commun, l’itinéraire et l’horaire sont les vôtres : pas de correspondance, pas d’arrêt intermédiaire, pas de marche jusqu’à un arrêt.</p>
<p>À Dour, où les villages sont dispersés et où les liaisons de bus se font rares en soirée, cette formule répond à des situations très concrètes :</p>
<ul>
<li>se rendre à un rendez-vous à l’hôpital ou chez un spécialiste à Mons ou dans le Borinage ;</li>
<li>rejoindre une <a href="{{stations}}">gare</a> ou un <a href="{{airport}}">aéroport</a> avec des bagages ;</li>
<li>aller au restaurant ou à une fête de famille sans se soucier du retour ;</li>
<li>accueillir un proche qui arrive de l’étranger et le conduire jusqu’à Wihéries ou Élouges ;</li>
<li>organiser le déplacement d’un parent âgé qui ne conduit plus.</li>
</ul>`,
        },
        {
          h2: 'Un service pour les particuliers',
          html: `<p>La plupart des demandes que nous recevons viennent de particuliers. Vous n’avez pas besoin d’un compte ni d’un abonnement : une demande par e-mail suffit, même pour un trajet unique.</p>
<p>Pour que le devis soit précis dès la première réponse, pensez à indiquer :</p>
<ul>
<li>la date et l’heure souhaitées, à l’aller comme au retour ;</li>
<li>les adresses complètes de départ et d’arrivée ;</li>
<li>le nombre de passagers et le volume de bagages ;</li>
<li>tout besoin particulier : siège enfant, aide pour monter à bord, arrêt en chemin.</li>
</ul>
<p>Si un point n’est pas réalisable, nous vous le disons clairement dans notre réponse plutôt que de vous laisser dans l’incertitude.</p>`,
        },
        {
          h2: 'Au départ de tous les villages de l’entité',
          html: `<p>La prise en charge peut se faire à Dour-centre comme dans les autres localités de la commune : <strong>Élouges</strong>, côté plaine de la Machine à Feu ; <strong>Wihéries</strong>, vers Quiévrain et la frontière ; <strong>Blaugies</strong>, au bord du Parc naturel des Hauts-Pays. Les communes voisines sont détaillées sur la page <a href="{{hainaut}}">zone desservie</a>.</p>
<p>Vous êtes plus nombreux ? Pour un groupe, une <a href="{{coach}}">location d’autocar avec chauffeur</a> est souvent plus adaptée. Et pour un déplacement professionnel, consultez <a href="{{business}}">transport pour les entreprises</a>.</p>`,
        },
      ],
      faq: [
        ['Combien de temps à l’avance faut-il réserver ?', 'Le plus tôt possible, surtout pour un départ très matinal, un week-end ou une période de forte demande comme le mois de juillet. Les demandes de dernière minute sont étudiées selon les disponibilités.'],
        ['Le chauffeur peut-il m’attendre pendant mon rendez-vous ?', 'C’est possible sur demande. Précisez la durée estimée de l’attente dans votre message afin que le devis en tienne compte.'],
        ['Puis-je demander un aller simple ?', 'Oui. Aller simple, aller-retour le même jour ou retour à une autre date : indiquez simplement ce dont vous avez besoin.'],
      ],
      related: ['airport', 'stations', 'hainaut'],
    },

    /* ------------------------------------------------------------ */
    airport: {
      slug: 'transfert-aeroport-dour',
      nav: 'Transfert aéroport',
      card: 'Charleroi, Bruxelles-Zaventem ou Lille : tout le groupe et ses bagages, directement devant le terminal.',
      service: 'Transfert aéroport en autocar depuis Dour',
      title: 'Transfert aéroport en autocar depuis Dour – Charleroi, Zaventem',
      desc: 'Transfert de groupe en autocar vers les aéroports de Charleroi, Bruxelles-Zaventem et Lille au départ de Dour et du Hainaut. Bagages compris, devis par e-mail.',
      eyebrow: 'Aéroports belges et Lille',
      h1: 'Transfert aéroport depuis Dour',
      lead: 'Un voyage de groupe, une équipe sportive, des invités de mariage ou une famille nombreuse : partez ensemble à l’heure prévue et arrivez directement devant le terminal, avec tous vos bagages.',
      img: 'airport',
      imgAlt: 'Hall de départ d’un aéroport',
      sections: [
        {
          h2: 'Trois aéroports à portée de Dour',
          html: `<p>Depuis Dour, aucun aéroport n’est accessible simplement en transports en commun : il faut d’abord rejoindre une gare, puis enchaîner train et navette. Un transfert privé supprime ces étapes. Selon votre vol, trois plateformes sont généralement concernées.</p>
<h3>Brussels South Charleroi Airport</h3>
<p>C’est l’aéroport belge le plus proche du Borinage, et la base de nombreuses compagnies à bas coût. Le trajet se fait essentiellement par autoroute, en direction de Mons puis de Charleroi. Les premiers vols décollant très tôt, c’est la destination pour laquelle les départs nocturnes sont les plus fréquents.</p>
<h3>Brussels Airport (Zaventem)</h3>
<p>L’aéroport national, au nord-est de Bruxelles, concentre les vols long-courriers et la plupart des compagnies régulières. Le trajet emprunte l’autoroute vers Bruxelles puis le ring : aux heures de pointe, la circulation y est dense, ce dont nous tenons compte pour fixer l’heure de départ.</p>
<h3>Aéroport de Lille</h3>
<p>Souvent oublié, l’aéroport de Lille-Lesquin se trouve juste de l’autre côté de la frontière française. Pour certaines destinations, il constitue une alternative intéressante au départ de Dour.</p>
<p>D’autres aéroports peuvent être étudiés sur demande : précisez-le dans votre message.</p>`,
        },
        {
          h2: 'Bien préparer votre transfert',
          html: `<p>Un transfert aéroport réussi se joue avant le départ. Dans votre demande, indiquez :</p>
<ul>
<li>l’aéroport, la date et <strong>l’heure de décollage</strong> (ou d’atterrissage pour un retour) ;</li>
<li>le <strong>numéro de vol</strong>, utile pour suivre un éventuel retard à l’arrivée ;</li>
<li>le nombre de voyageurs, de valises et de bagages hors format (poussette, vélo, skis) ;</li>
<li>l’adresse de prise en charge à Dour, Élouges, Wihéries, Blaugies ou ailleurs.</li>
</ul>
<p>L’heure de départ vous est proposée en fonction de l’aéroport, de l’heure du vol et du trafic prévisible. Pour un vol au départ d’une <a href="{{stations}}">gare internationale</a> plutôt que d’un aéroport, le principe est le même.</p>`,
        },
        {
          h2: 'Et pour le retour ?',
          html: `<p>Vous pouvez demander l’aller seul, le retour seul ou les deux. Pour un retour, la prise en charge se fait à la sortie de la zone d’arrivée ; le numéro de vol permet d’ajuster l’horaire si l’avion a du retard.</p>
<p>Pour un groupe, l’autocar évite de répartir les voyageurs dans plusieurs voitures et de coordonner plusieurs arrivées : tout le monde embarque au même point de rendez-vous, à Dour ou ailleurs dans la région. Pour une ou deux personnes seulement, voyez plutôt <a href="{{chauffeur}}">chauffeur privé à Dour</a>. Les entreprises trouveront plus d’informations sur la page <a href="{{business}}">transport pour les entreprises</a>.</p>`,
        },
      ],
      faq: [
        ['Assurez-vous les transferts de nuit ou très tôt le matin ?', 'Les départs matinaux sont fréquents pour les vols au départ de Charleroi. Indiquez l’heure de votre vol dans votre demande : nous vous confirmons la faisabilité et l’heure de prise en charge dans le devis.'],
        ['Que se passe-t-il si mon vol retour a du retard ?', 'Communiquez votre numéro de vol au moment de la réservation. Il permet de suivre l’heure d’arrivée réelle ; les conditions applicables en cas de retard important sont précisées dans votre devis.'],
        ['Quel est le prix d’un transfert vers Charleroi ou Zaventem ?', 'Le prix dépend de l’aéroport, de l’horaire et du nombre de passagers. Il vous est communiqué par e-mail avant toute confirmation.'],
        ['Pouvez-vous transporter des sièges enfants ou des bagages volumineux ?', 'Signalez-le dans votre demande, avec l’âge des enfants ou les dimensions des bagages, afin que nous puissions vous répondre précisément.'],
      ],
      related: ['stations', 'brussels', 'chauffeur'],
    },

    /* ------------------------------------------------------------ */
    stations: {
      slug: 'transport-gares-dour',
      nav: 'Transport vers les gares',
      card: 'Saint-Ghislain, Mons, Valenciennes, Bruxelles-Midi ou Lille : arrivez à l’heure pour votre train.',
      service: 'Transport vers les gares depuis Dour',
      title: 'Transport vers les gares depuis Dour – Mons, Bruxelles-Midi',
      desc: 'Rejoignez les gares de Saint-Ghislain, Mons, Valenciennes, Bruxelles-Midi ou Lille depuis Dour avec un chauffeur. Trajet de porte à quai, sur devis.',
      eyebrow: 'Gares belges et françaises',
      h1: 'Transport vers les gares depuis Dour',
      lead: 'Dour n’a plus de gare voyageurs. Pour prendre un train, il faut d’abord rejoindre Saint-Ghislain, Mons ou une gare internationale : nous organisons ce premier — ou dernier — tronçon.',
      sections: [
        {
          h2: 'Quelle gare pour quel voyage ?',
          html: `<p>Le choix de la gare dépend de votre destination finale. Voici les cas les plus courants au départ de Dour.</p>
<h3>Saint-Ghislain et Mons : le réseau belge</h3>
<p>La gare de Saint-Ghislain est la gare importante la plus proche de Dour. Celle de <a href="{{mons}}">Mons</a>, un peu plus loin, offre davantage de liaisons directes, notamment vers Bruxelles. Pour un navetteur occasionnel ou un étudiant chargé de bagages, un trajet jusqu’au quai évite la dépendance aux horaires de bus.</p>
<h3>Bruxelles-Midi : l’international</h3>
<p>C’est de <a href="{{brussels}}">Bruxelles-Midi</a> que partent les trains à grande vitesse vers Paris, Londres, Amsterdam ou Cologne. Quand le départ est matinal ou que le retour est tardif, rejoindre directement la gare en voiture depuis Dour est souvent plus sûr qu’une correspondance serrée.</p>
<h3>Valenciennes et Lille : côté français</h3>
<p>La gare de <a href="{{valenciennes}}">Valenciennes</a>, toute proche de la frontière, donne accès au réseau français, avec des trains vers Paris. Lille, avec ses deux gares voisines, est un nœud ferroviaire majeur vers le reste de la France et l’Europe.</p>`,
        },
        {
          h2: 'Ce qu’il faut nous indiquer',
          html: `<ul>
<li>la gare et l’<strong>heure de départ de votre train</strong> — ou son heure d’arrivée pour un retour ;</li>
<li>le numéro du train pour les liaisons internationales ;</li>
<li>le nombre de voyageurs et de bagages ;</li>
<li>votre adresse à Dour, Élouges, Wihéries ou Blaugies.</li>
</ul>
<p>Nous vous proposons une heure de prise en charge qui laisse une marge raisonnable avant le départ, en particulier pour les trains internationaux, dont l’embarquement ferme plus tôt.</p>
<p>Votre voyage commence plutôt en avion ? Consultez la page <a href="{{airport}}">transfert aéroport depuis Dour</a>.</p>`,
        },
      ],
      faq: [
        ['Y a-t-il une gare à Dour ?', 'Il n’y a plus de gare desservie par des trains de voyageurs à Dour. Les gares les plus utilisées par les habitants sont celles de Saint-Ghislain et de Mons.'],
        ['Pouvez-vous venir me chercher à la gare à mon retour ?', 'Oui. Indiquez la gare et l’heure d’arrivée prévue de votre train ; le point de rencontre vous est confirmé avec le devis.'],
        ['Est-il possible de combiner gare et aéroport ?', 'Oui : par exemple un départ de Dour vers Bruxelles-Midi et un retour depuis l’aéroport de Charleroi. Décrivez les deux trajets dans la même demande.'],
      ],
      related: ['airport', 'mons', 'brussels'],
    },

    /* ------------------------------------------------------------ */
    mons: {
      slug: 'transport-dour-mons',
      nav: 'Dour – Mons',
      card: 'Gare, hôpitaux, université, Grand-Place : le trajet le plus demandé au départ de Dour.',
      service: 'Transport privé entre Dour et Mons',
      title: 'Transport de Dour à Mons avec chauffeur – trajet privé',
      desc: 'Trajet privé entre Dour et Mons : gare, hôpitaux, université, centre-ville, Mons Expo. Aller simple ou aller-retour avec chauffeur, sur devis.',
      eyebrow: 'Dour ⇄ Mons',
      h1: 'Transport de Dour à Mons',
      lead: 'Mons, chef-lieu de la province de Hainaut, se trouve à une vingtaine de kilomètres de Dour. C’est la destination du quotidien : soins, études, démarches, sorties.',
      sections: [
        {
          h2: 'Pourquoi se rend-on à Mons depuis Dour ?',
          html: `<p>Pour beaucoup d’habitants de Dour, Mons est la « grande ville » de référence. On s’y rend pour des raisons très différentes, et chacune a ses contraintes d’horaire.</p>
<ul>
<li><strong>La gare de Mons</strong>, pour un train direct vers Bruxelles ou une correspondance — voir aussi <a href="{{stations}}">transport vers les gares</a>.</li>
<li><strong>Les hôpitaux et cabinets médicaux</strong>, pour une consultation, un examen ou une sortie d’hospitalisation, quand conduire soi-même n’est pas recommandé.</li>
<li><strong>L’université et les hautes écoles</strong>, en début et fin de semaine ou en période d’examens.</li>
<li><strong>Le centre historique</strong> : la Grand-Place, le beffroi classé au patrimoine mondial, les musées et les restaurants.</li>
<li><strong>Les salons et événements</strong> organisés au parc des expositions et dans les salles de la ville.</li>
</ul>`,
        },
        {
          h2: 'Un trajet court, mais pas toujours simple',
          html: `<p>Sur la carte, Dour et Mons sont voisines. En pratique, les transports en commun demandent souvent une correspondance et leurs horaires se raréfient le soir et le dimanche. Le stationnement dans le centre de Mons, piétonnier en partie, peut aussi compliquer un rendez-vous à heure fixe.</p>
<p>Avec un <a href="{{chauffeur}}">chauffeur privé</a>, vous êtes déposé à l’adresse exacte : devant l’entrée de l’hôpital, au pied de la gare ou à proximité immédiate de la Grand-Place. Pour un aller-retour, l’heure de reprise peut être fixée à l’avance ou ajustée selon la durée réelle du rendez-vous, si cela a été convenu dans le devis.</p>`,
        },
        {
          h2: 'Le Doudou et les grands rendez-vous montois',
          html: `<p>Chaque année, la ducasse de Mons — le Doudou — attire une foule considérable dans le centre-ville, dont de nombreux accès sont alors fermés à la circulation. Pour ce type de journée, comme pour un concert ou un match, mieux vaut réserver bien à l’avance et prévoir un point de rendez-vous précis pour le retour. La page <a href="{{events}}">transport pour événements</a> détaille la marche à suivre.</p>`,
        },
      ],
      faq: [
        ['Combien de temps dure le trajet entre Dour et Mons ?', 'La durée dépend de l’adresse exacte à Dour et à Mons ainsi que de la circulation, plus dense aux heures de pointe. Une estimation vous est donnée avec le devis.'],
        ['Peut-on prévoir un aller-retour pour un rendez-vous médical ?', 'Oui. Précisez l’heure du rendez-vous et sa durée approximative : l’attente sur place ou un retour à heure convenue peuvent être prévus dans le devis.'],
        ['Desservez-vous aussi les communes autour de Mons ?', 'Les demandes vers les communes de la région montoise sont étudiées de la même manière. Indiquez simplement l’adresse de destination.'],
      ],
      related: ['stations', 'brussels', 'hainaut'],
    },

    /* ------------------------------------------------------------ */
    brussels: {
      slug: 'transport-dour-bruxelles',
      nav: 'Dour – Bruxelles',
      card: 'Gare du Midi, quartier européen, salons, aéroport : rejoignez la capitale sans correspondance.',
      service: 'Transport privé entre Dour et Bruxelles',
      title: 'Transport de Dour à Bruxelles avec chauffeur privé',
      desc: 'De Dour à Bruxelles en trajet direct : gare du Midi, quartier européen, Brussels Expo, aéroport. Chauffeur privé pour particuliers et entreprises, sur devis.',
      eyebrow: 'Dour ⇄ Bruxelles',
      h1: 'Transport de Dour à Bruxelles',
      lead: 'Rejoindre la capitale depuis Dour suppose normalement un bus, puis un train. En voiture avec chauffeur, le trajet se fait d’une traite, par l’autoroute.',
      sections: [
        {
          h2: 'Les destinations bruxelloises les plus demandées',
          html: `<p>Bruxelles est vaste, et l’endroit où vous allez change sensiblement l’organisation du trajet.</p>
<ul>
<li><strong>Bruxelles-Midi</strong> : la gare des trains à grande vitesse vers Paris, Londres, Amsterdam et l’Allemagne.</li>
<li><strong>Le quartier européen</strong> et le centre d’affaires, pour une réunion, une audition ou un rendez-vous dans une administration ou une ambassade.</li>
<li><strong>Brussels Expo</strong>, sur le plateau du Heysel, pour les grands salons professionnels et grand public.</li>
<li><strong>Le centre-ville</strong> : Grand-Place, théâtres, salles de concert, restaurants.</li>
<li><strong>Brussels Airport</strong> à Zaventem, traité en détail sur la page <a href="{{airport}}">transfert aéroport</a>.</li>
</ul>`,
        },
        {
          h2: 'Tenir compte de la circulation',
          html: `<p>Le trajet emprunte l’autoroute depuis la région de Mons jusqu’à l’entrée de Bruxelles. Hors heures de pointe, il est fluide. Le matin en semaine, en revanche, l’approche de la capitale et le ring ralentissent fortement : c’est la principale variable à anticiper.</p>
<p>C’est pourquoi nous vous demandons toujours l’heure à laquelle vous devez <em>être sur place</em>, et non seulement l’heure à laquelle vous souhaitez partir. L’heure de prise en charge à Dour est ensuite proposée avec une marge adaptée au jour et à l’horaire.</p>
<p>Bon à savoir : la Région de Bruxelles-Capitale applique une zone de basses émissions à l’ensemble de son territoire. En voyageant avec un chauffeur, vous n’avez pas à vérifier si votre propre véhicule y est autorisé ni à chercher un parking.</p>`,
        },
        {
          h2: 'Une journée à Bruxelles, aller et retour',
          html: `<p>Pour une journée de salon, une série de réunions ou une sortie culturelle, le plus simple est de prévoir l’aller et le retour dans la même demande. Le retour peut être fixé à une heure précise ou, si cela est prévu au devis, ajusté en fin de journée.</p>
<p>Les entreprises qui envoient régulièrement des collaborateurs dans la capitale peuvent consulter la page <a href="{{business}}">transport pour les entreprises</a>.</p>`,
        },
      ],
      faq: [
        ['Quel est le meilleur moment pour partir de Dour vers Bruxelles ?', 'En semaine, l’arrivée sur Bruxelles est la plus chargée tôt le matin. Donnez-nous l’heure à laquelle vous devez être sur place : l’heure de départ est calculée en conséquence.'],
        ['Pouvez-vous me déposer à une adresse précise dans Bruxelles ?', 'Oui, le trajet se fait de porte à porte. Si l’adresse se situe dans une zone piétonne, le point de dépose le plus proche vous est indiqué.'],
        ['Le retour tard le soir est-il possible ?', 'Oui, sur réservation. Précisez l’heure et le lieu de reprise souhaités, par exemple à la sortie d’un spectacle.'],
      ],
      related: ['airport', 'stations', 'business'],
    },

    /* ------------------------------------------------------------ */
    valenciennes: {
      slug: 'transport-dour-valenciennes',
      nav: 'Dour – Valenciennes',
      card: 'De l’autre côté de la frontière : gare, centre-ville, zones d’activité du Valenciennois.',
      service: 'Transport privé entre Dour et Valenciennes',
      title: 'Transport de Dour à Valenciennes – trajet transfrontalier',
      desc: 'Trajet privé entre Dour et Valenciennes (France) : gare, centre-ville, entreprises du Valenciennois. Chauffeur pour vos déplacements transfrontaliers, sur devis.',
      eyebrow: 'Dour ⇄ Valenciennes (France)',
      h1: 'Transport de Dour à Valenciennes',
      lead: 'Dour touche la frontière française. Valenciennes, à une trentaine de kilomètres, est aussi proche que bien des villes belges — mais presque impossible à rejoindre en transports en commun.',
      sections: [
        {
          h2: 'Une ville voisine, un autre réseau',
          html: `<p>Depuis Wihéries ou Élouges, la France est à quelques minutes. Pourtant, aucune ligne régulière simple ne relie Dour à Valenciennes : les réseaux belge et français s’arrêtent chacun à la frontière ou presque. Pour qui ne conduit pas — ou ne souhaite pas conduire —, le chauffeur privé est souvent la seule solution directe.</p>
<p>On nous contacte notamment pour :</p>
<ul>
<li><strong>la gare de Valenciennes</strong>, d’où partent des trains vers Paris et Lille — une option à comparer avec Bruxelles-Midi, détaillée sur la page <a href="{{stations}}">transport vers les gares</a> ;</li>
<li><strong>le centre-ville</strong>, ses commerces, ses restaurants et son musée des Beaux-Arts ;</li>
<li><strong>les zones d’activité du Valenciennois</strong>, où sont implantées de grandes entreprises industrielles ;</li>
<li><strong>les rencontres sportives et les spectacles</strong> organisés dans l’agglomération.</li>
</ul>`,
        },
        {
          h2: 'Travailleurs frontaliers et déplacements professionnels',
          html: `<p>La région compte de nombreux travailleurs frontaliers, dans les deux sens. Un trajet ponctuel peut dépanner lorsque le véhicule habituel est immobilisé, ou pour accueillir un visiteur arrivant en train à Valenciennes et attendu sur un site dans le Borinage.</p>
<p>Pour des besoins récurrents côté entreprise — visiteurs, auditeurs, techniciens en mission —, voyez la page <a href="{{business}}">transport pour les entreprises</a>.</p>`,
        },
        {
          h2: 'Passer la frontière : ce qu’il faut savoir',
          html: `<p>La Belgique et la France font partie de l’espace Schengen : il n’y a pas de contrôle systématique à la frontière. Chaque passager doit néanmoins avoir sur lui une pièce d’identité en cours de validité, des contrôles ponctuels restant possibles.</p>
<p>Dans votre demande, indiquez l’adresse française complète, avec le code postal : plusieurs communes de l’agglomération portent des noms proches, et cela évite toute confusion.</p>
<p>Vous cherchez une destination belge ? Voyez aussi <a href="{{mons}}">Dour – Mons</a>.</p>`,
        },
      ],
      faq: [
        ['Assurez-vous des trajets vers d’autres villes françaises proches ?', 'Les demandes vers les communes du Valenciennois et du Nord sont étudiées au cas par cas. Indiquez l’adresse exacte de destination dans votre message.'],
        ['Faut-il un document particulier pour passer la frontière ?', 'Une carte d’identité ou un passeport en cours de validité suffit pour les ressortissants de l’Union européenne. Les voyageurs d’autres nationalités doivent vérifier les conditions qui leur sont applicables.'],
        ['Peut-on venir me chercher à la gare de Valenciennes pour aller à Dour ?', 'Oui. Communiquez l’heure d’arrivée de votre train et l’adresse de destination à Dour, Blaugies, Wihéries ou Élouges.'],
      ],
      related: ['stations', 'mons', 'business'],
    },

    /* ------------------------------------------------------------ */
    events: {
      slug: 'transport-evenements-dour',
      nav: 'Transport événements',
      card: 'Mariages, fêtes de famille, concerts, soirées : vos invités transportés ensemble en autocar, aller et retour.',
      service: 'Transport en autocar pour événements à Dour',
      title: 'Autocar pour mariage et événements à Dour – transport d’invités',
      desc: 'Mariage, anniversaire, concert ou soirée d’entreprise dans la région de Dour : un autocar avec chauffeur pour l’aller et le retour de vos invités. Sur devis.',
      eyebrow: 'Mariages · fêtes · concerts',
      h1: 'Transport pour événements à Dour et dans la région',
      lead: 'Le jour d’un événement, personne ne devrait avoir à choisir entre profiter de la soirée et reprendre le volant. Organisez les trajets à l’avance.',
      img: 'event',
      imgAlt: 'Public réuni dans une salle lors d’un événement',
      sections: [
        {
          h2: 'Pour quels événements ?',
          html: `<p>Un événement réussi tient aussi à sa logistique. Voici les situations pour lesquelles un transport organisé fait la différence.</p>
<h3>Mariages et fêtes de famille</h3>
<p>Entre la maison communale, la cérémonie, la séance photo et la salle, une journée de mariage multiplie les déplacements. Un autocar peut réunir les invités en un seul convoi — et surtout les ramener en fin de soirée, sans que personne ne reprenne le volant. Il peut aussi faire la navette entre les hôtels de la région et la salle pour les invités venus de loin. Communions, anniversaires et jubilés posent les mêmes questions, à plus petite échelle.</p>
<h3>Concerts, festivals et sorties</h3>
<p>Un concert à Mons, un spectacle à Bruxelles, un match à Valenciennes : l’aller est rarement le problème, c’est le retour tardif qui l’est. Réserver les deux trajets vous évite de chercher une solution à minuit. Pour le grand rendez-vous de juillet, voyez la page consacrée au <a href="{{festival}}">transport pour le Dour Festival</a>.</p>
<h3>Événements professionnels</h3>
<p>Séminaire, repas de fin d’année, inauguration : le transport des participants est détaillé sur la page <a href="{{business}}">transport pour les entreprises</a>.</p>`,
        },
        {
          h2: 'Préparer le transport de votre événement',
          html: `<p>Plus votre demande est précise, plus la proposition le sera. Idéalement, indiquez :</p>
<ul>
<li>la date, le ou les lieux, et le <strong>déroulé horaire</strong> de la journée ;</li>
<li>le nombre de personnes à transporter et leurs points de départ ;</li>
<li>l’heure de fin prévue — et si elle est susceptible de glisser ;</li>
<li>les besoins particuliers : personne à mobilité réduite, tenue volumineuse, matériel.</li>
</ul>
<p>Pour les dates très demandées — samedis de mai à septembre, fêtes de fin d’année —, il est prudent de nous écrire plusieurs semaines à l’avance. Nous vous indiquons clairement ce qui est réalisable pour la taille de votre groupe.</p>`,
        },
        {
          h2: 'Des lieux de réception dans les Hauts-Pays',
          html: `<p>La campagne autour de Blaugies et des Honnelles compte des fermes, des salles et des restaurants appréciés pour les réceptions, souvent à l’écart des grands axes et sans transport public le soir. C’est précisément là qu’un retour organisé prend tout son sens. Pour situer ces villages, voyez la page <a href="{{guide}}">Découvrir Dour</a>.</p>`,
        },
      ],
      faq: [
        ['Pouvez-vous transporter un groupe d’invités ?', 'Indiquez le nombre de personnes et les lieux de départ : nous vous répondons sur ce qui est possible pour la taille de votre groupe, éventuellement en plusieurs rotations.'],
        ['Peut-on prévoir un retour à une heure non fixée ?', 'Une plage horaire de retour peut être convenue à l’avance. Les modalités — attente, heure limite — sont précisées dans le devis.'],
        ['Travaillez-vous avec des salles ou des organisateurs ?', 'Nous n’annonçons aucun partenariat. Un organisateur peut toutefois nous contacter directement pour planifier le transport de ses invités.'],
      ],
      related: ['festival', 'business', 'chauffeur'],
    },

    /* ------------------------------------------------------------ */
    festival: {
      slug: 'transport-dour-festival',
      nav: 'Transport Dour Festival',
      card: 'Groupes de festivaliers : rejoindre la plaine de la Machine à Feu depuis une gare, un aéroport ou votre logement.',
      service: 'Transport privé pour le Dour Festival',
      title: 'Transport pour le Dour Festival 2027 – chauffeur privé',
      desc: 'Rejoindre le Dour Festival depuis l’aéroport, une gare ou votre logement : transport privé vers la plaine de la Machine à Feu. Service indépendant, sur devis.',
      eyebrow: 'Juillet · Plaine de la Machine à Feu',
      h1: 'Transport pour le Dour Festival',
      lead: 'Chaque été, le festival attire à Dour des visiteurs venus de toute l’Europe. Voici comment organiser votre arrivée et votre départ avec un chauffeur privé.',
      sections: [
        {
          h2: 'Le festival en quelques repères',
          html: `<p>Le Dour Festival est l’un des grands festivals de musiques actuelles de Belgique. Il se tient sur la <strong>plaine de la Machine à Feu</strong>, rue d’Élouges à 7370 Dour, sur plusieurs jours, avec un camping pour les festivaliers.</p>
<p>L’édition 2027 est annoncée du <strong>7 au 11 juillet 2027</strong>. Les dates, les horaires, les accès et les parkings sont fixés par l’organisateur et peuvent évoluer : vérifiez toujours les informations à jour sur le <a href="https://www.dourfestival.eu/" rel="noopener">site officiel du festival</a> avant de réserver quoi que ce soit.</p>
<p><em>AutoCar Dour est un service de transport indépendant. Nous ne sommes ni partenaire ni prestataire officiel du Dour Festival.</em></p>`,
        },
        {
          h2: 'Dans quels cas un transport privé est-il utile ?',
          html: `<ul>
<li><strong>Vous arrivez en avion</strong>, à Charleroi, Bruxelles ou Lille, avec tente et sac à dos : un <a href="{{airport}}">transfert depuis l’aéroport</a> vous évite un enchaînement de navettes et de trains.</li>
<li><strong>Vous arrivez en train</strong> à Mons, Saint-Ghislain, Valenciennes ou Bruxelles-Midi — voir <a href="{{stations}}">transport vers les gares</a>.</li>
<li><strong>Vous logez hors du site</strong>, dans un hôtel, un gîte ou chez l’habitant dans la région, et souhaitez des allers-retours quotidiens sans conduire.</li>
<li><strong>Vous repartez en décalé</strong>, tôt le dernier matin ou en pleine nuit, quand les solutions collectives sont saturées ou inexistantes.</li>
<li><strong>Vous venez en groupe</strong> — bande d’amis, association, voyage organisé — et préférez un seul autocar direct plutôt qu’une série de navettes.</li>
</ul>`,
        },
        {
          h2: 'Réserver pour la période du festival',
          html: `<p>Pendant ces cinq jours, la demande de transport autour de Dour est sans commune mesure avec le reste de l’année, et certaines routes proches du site sont réglementées. Quelques conseils :</p>
<ul>
<li><strong>Réservez tôt.</strong> N’attendez pas la semaine du festival pour envoyer votre demande.</li>
<li><strong>Donnez un point de rendez-vous précis</strong> pour le retour : les abords du site sont très fréquentés, et le point de prise en charge exact dépend du plan de circulation de l’édition.</li>
<li><strong>Indiquez le volume de vos bagages</strong> — matériel de camping compris.</li>
<li><strong>Prévoyez de la marge</strong> si vous enchaînez avec un train ou un avion.</li>
</ul>
<p>Le lieu exact de dépose et de reprise vous est confirmé dans le devis, en fonction des accès autorisés au moment du festival.</p>`,
        },
        {
          h2: 'Profiter de votre séjour pour découvrir la région',
          html: `<p>Entre deux journées de concerts, les environs méritent le détour : le terril Saint-Antoine et son belvédère, le RAVeL des Hauts-Pays, les villages du parc naturel. Notre page <a href="{{guide}}">Découvrir Dour</a> en donne un aperçu.</p>`,
        },
      ],
      faq: [
        ['AutoCar Dour est-il le transporteur officiel du festival ?', 'Non. AutoCar Dour est un service indépendant, sans lien avec l’organisation du Dour Festival. Pour les navettes officielles, consultez le site du festival.'],
        ['Pouvez-vous me déposer à l’entrée du site ?', 'Le point de dépose dépend du plan de circulation mis en place par l’organisateur et les autorités. Il vous est précisé dans le devis, au plus près des accès autorisés.'],
        ['Peut-on réserver des allers-retours quotidiens entre un logement et le festival ?', 'Oui, indiquez l’adresse de votre logement, les jours concernés et les horaires souhaités. La faisabilité, notamment pour les retours de nuit, vous est confirmée dans la réponse.'],
        ['Quand a lieu le Dour Festival 2027 ?', 'L’édition 2027 est annoncée du 7 au 11 juillet 2027 sur la plaine de la Machine à Feu. Vérifiez les dates définitives sur le site officiel du festival.'],
      ],
      related: ['airport', 'stations', 'events'],
    },

    /* ------------------------------------------------------------ */
    business: {
      slug: 'transport-entreprises-dour',
      nav: 'Transport entreprises',
      card: 'Équipes, séminaires, salons, visiteurs : les déplacements de groupe de votre entreprise en autocar.',
      service: 'Location d’autocar avec chauffeur pour les entreprises',
      title: 'Autocar avec chauffeur pour entreprises – Dour et Borinage',
      desc: 'Location d’autocar avec chauffeur pour les entreprises de Dour et du Borinage : séminaires, salons, team buildings, navettes de personnel, accueil de visiteurs.',
      eyebrow: 'Sociétés · institutions · indépendants',
      h1: 'Transport en autocar pour les entreprises',
      lead: 'Une équipe à conduire à un salon, un séminaire à l’extérieur, un team building, une délégation de visiteurs à accueillir : votre personnel voyage ensemble, et vous vous concentrez sur le rendez-vous.',
      img: 'interior',
      imgAlt: 'Intérieur soigné d’une voiture',
      sections: [
        {
          h2: 'Les besoins des entreprises de la région',
          html: `<p>Les entreprises de Dour, d’Élouges et des zones d’activité du Borinage reçoivent régulièrement des personnes qui ne connaissent pas la région et ne disposent pas d’un véhicule sur place. Les situations les plus fréquentes :</p>
<ul>
<li><strong>Salons et séminaires</strong>, avec un aller et un retour communs pour toute l’équipe, par exemple vers <a href="{{brussels}}">Bruxelles</a> ou Lille ;</li>
<li><strong>Team buildings et sorties d’entreprise</strong>, avec un autocar à disposition pour la journée ;</li>
<li><strong>Navettes de personnel</strong> ponctuelles, lors d’un déménagement de site, d’un chantier ou d’une indisponibilité de parking ;</li>
<li><strong>Accueil de délégations</strong> — clients, fournisseurs, auditeurs — à l’<a href="{{airport}}">aéroport</a> ou en <a href="{{stations}}">gare</a>, puis trajet jusqu’au site ;</li>
<li><strong>Événements internes</strong> : repas d’équipe, fête du personnel, inauguration — voir aussi <a href="{{events}}">transport pour événements</a>.</li>
</ul>`,
        },
        {
          h2: 'Une organisation simple pour la personne qui réserve',
          html: `<p>Dans une PME, la réservation des déplacements revient souvent à une personne qui a bien d’autres tâches. Notre fonctionnement est volontairement simple :</p>
<ul>
<li>une <strong>demande par e-mail</strong>, avec les noms des passagers, les horaires et les adresses ;</li>
<li>une <strong>réponse écrite</strong> reprenant le trajet et son prix, que vous pouvez faire valider en interne ;</li>
<li>une <strong>confirmation</strong> que vous transmettez telle quelle au voyageur.</li>
</ul>
<p>Pour l’accueil d’un visiteur, indiquez son numéro de vol ou de train et un numéro où le joindre. Si vous avez des exigences de facturation — bon de commande, référence interne, mentions particulières —, précisez-les dès la demande.</p>`,
        },
        {
          h2: 'Besoins ponctuels ou réguliers',
          html: `<p>Certaines sociétés nous écrivent une fois par an, d’autres ont des visiteurs chaque mois. Dans les deux cas, chaque trajet fait l’objet d’une demande et d’une confirmation écrites. Si vos besoins sont récurrents, décrivez-les dans votre premier message : nous verrons ensemble comment y répondre au mieux.</p>
<p>Pour un seul visiteur ou une réunion à deux, un <a href="{{chauffeur}}">chauffeur privé</a> suffit souvent. Les formules et ce qui détermine le prix d’un autocar sont expliqués sur la page <a href="{{coach}}">location d’autocar avec chauffeur</a>.</p>`,
        },
      ],
      faq: [
        ['Délivrez-vous une facture ?', 'Indiquez vos coordonnées de facturation et vos éventuelles références internes dans votre demande ; les modalités vous sont confirmées avec le devis.'],
        ['Pouvez-vous accueillir un visiteur étranger à l’aéroport ?', 'Oui. Transmettez-nous son nom, son numéro de vol et l’adresse où le conduire. La page transfert aéroport détaille les informations utiles.'],
        ['Est-il possible de réserver plusieurs trajets en une seule demande ?', 'Oui : listez simplement les trajets, avec pour chacun la date, l’horaire, les adresses et le nombre de passagers.'],
      ],
      related: ['airport', 'brussels', 'events'],
    },

    /* ------------------------------------------------------------ */
    hainaut: {
      slug: 'location-autocar-hainaut',
      nav: 'Zone desservie',
      card: 'Dour et ses villages, le Borinage, les Hauts-Pays : les communes au départ desquelles nous intervenons.',
      service: 'Location d’autocar avec chauffeur dans le Hainaut',
      title: 'Location autocar dans le Hainaut – Dour, Borinage, Hauts-Pays',
      desc: 'Location d’autocar avec chauffeur dans l’ouest du Hainaut : Dour, Élouges, Wihéries, Blaugies et les communes voisines du Borinage et des Hauts-Pays.',
      eyebrow: 'Hainaut · Wallonie',
      h1: 'Location d’autocar dans le Hainaut : notre zone autour de Dour',
      lead: 'AutoCar Dour est ancré à Dour, à l’ouest de la province de Hainaut, entre le Borinage, les Hauts-Pays et la frontière française.',
      sections: [
        {
          h2: 'Les quatre localités de Dour',
          html: `<p>L’entité de Dour (code postal 7370) réunit quatre anciennes communes, qui forment le cœur de notre zone de prise en charge.</p>
<ul>
<li><strong>Dour</strong> — le centre, avec ses commerces, ses écoles et ses services, au pied du terril Saint-Antoine.</li>
<li><strong>Élouges</strong> — au nord, proche des axes vers Mons et de la plaine de la Machine à Feu, connue pour le <a href="{{festival}}">festival</a>.</li>
<li><strong>Wihéries</strong> — à l’ouest, tournée vers Quiévrain et la France.</li>
<li><strong>Blaugies</strong> — au sud, le village le plus rural, en lisière du Parc naturel des Hauts-Pays.</li>
</ul>
<p>Partout dans l’entité, la prise en charge se fait au point convenu : cour d’école, local du club, parking, salle ou domicile. Pour en savoir plus sur ces villages, lisez <a href="{{guide}}">Découvrir Dour</a>.</p>`,
        },
        {
          h2: 'Les communes voisines',
          html: `<p>Dour se situe à la charnière de deux territoires bien distincts, et les demandes viennent logiquement des deux côtés.</p>
<h3>Côté Borinage</h3>
<p>Au nord et à l’est, l’ancien bassin minier : Boussu et Hornu — où se visite le site du Grand-Hornu, inscrit au patrimoine mondial —, Colfontaine, Saint-Ghislain et sa gare, Frameries. Un tissu urbain dense, bien relié à Mons.</p>
<h3>Côté Hauts-Pays et frontière</h3>
<p>Au sud et à l’ouest, un paysage de bocage et de petits villages : Honnelles, Quiévrain, Hensies. Ici, les distances sont courtes mais les transports publics rares, surtout le soir et le week-end.</p>
<p>Si vous habitez l’une de ces communes, votre demande est étudiée de la même manière que pour Dour. Indiquez simplement votre adresse complète.</p>`,
        },
        {
          h2: 'Vers où peut-on aller ?',
          lead: 'La zone de départ est locale ; les destinations, elles, dépassent largement le Hainaut.',
          cards: ['groups', 'schools', 'airport', 'mons', 'brussels', 'valenciennes'],
        },
        {
          h2: 'Un service local, sur demande',
          html: `<p>Nous ne prétendons pas couvrir toute la province : le Hainaut s’étend de Tournai à Charleroi. Notre connaissance du terrain est celle de son extrémité ouest — ses rues, ses raccourcis, ses accès à l’autoroute. C’est cette proximité qui permet de proposer une heure de prise en charge réaliste. Pour un trajet partant d’ailleurs, écrivez-nous : nous vous dirons franchement si nous pouvons y répondre.</p>`,
        },
      ],
      faq: [
        ['Ma commune n’est pas citée : puis-je quand même faire une demande ?', 'Oui. Les communes mentionnées sont les plus proches de Dour, mais la liste n’est pas limitative. Indiquez votre adresse et nous vous répondrons sur la faisabilité.'],
        ['Intervenez-vous à Mons même ?', 'Mons est avant tout une destination fréquente au départ de Dour. Pour un trajet partant de Mons, envoyez votre demande : elle sera étudiée selon les disponibilités.'],
        ['Faites-vous des trajets vers la France ?', 'Oui, notamment vers Valenciennes et le Nord. Voyez la page consacrée au trajet Dour – Valenciennes.'],
      ],
      related: ['coach', 'groups', 'guide'],
    },

    /* ------------------------------------------------------------ */
    guide: {
      slug: 'decouvrir-dour',
      nav: 'Découvrir Dour',
      card: 'Terril Saint-Antoine, RAVeL, Hauts-Pays, Blaugies : les lieux à connaître dans la commune.',
      title: 'Découvrir Dour : terril, RAVeL, Hauts-Pays et patrimoine minier',
      desc: 'Que voir à Dour ? Terril Saint-Antoine, site du Belvédère, RAVeL des Hauts-Pays, parc naturel, Brasserie de Blaugies et patrimoine minier : le guide local.',
      eyebrow: 'Guide local',
      h1: 'Découvrir Dour et les Hauts-Pays',
      lead: 'Connue dans toute l’Europe pour son festival, Dour est aussi une commune de terrils reboisés, de sentiers et de villages, aux portes d’un parc naturel.',
      sections: [
        {
          h2: 'Dour en bref',
          html: `<p>Dour est une commune francophone de Wallonie, dans la province de Hainaut, tout contre la frontière française. Elle compte environ 16 600 habitants pour une superficie d’un peu plus de 33 km², répartis entre quatre localités : Dour, Élouges, Wihéries et Blaugies.</p>
<p>Son histoire est celle du Borinage : pendant plus d’un siècle, le charbon a façonné le paysage, les quartiers et la vie sociale. Les charbonnages ont fermé, mais ils ont laissé des terrils, d’anciennes voies ferrées et des cités ouvrières qui donnent aujourd’hui à la commune son caractère — et ses plus belles promenades.</p>`,
        },
        {
          h2: 'Le terril Saint-Antoine et le site du Belvédère',
          html: `<p>Visible de loin, le terril Saint-Antoine domine le centre de Dour. Comme beaucoup de terrils de la région, cette colline artificielle née de l’exploitation minière a été reconquise par la végétation. Le site du Belvédère, aménagé à ses abords, est devenu un lieu de promenade et de sport apprécié des habitants, avec une vue dégagée sur le Borinage et, par temps clair, bien au-delà.</p>
<p>C’est un bon point de départ pour comprendre la géographie de la commune : la ville au pied du terril, la plaine vers Élouges, les collines boisées vers le sud.</p>`,
        },
        {
          h2: 'Le RAVeL des Hauts-Pays',
          html: `<p>Une ancienne ligne de chemin de fer a été transformée en voie verte : le RAVeL des Hauts-Pays. Réservé aux piétons, aux cyclistes et aux cavaliers, il quitte Dour vers le sud et traverse la campagne en direction des Honnelles. Le relief y est doux — héritage du rail —, ce qui en fait un itinéraire accessible aux familles.</p>
<p>Depuis le RAVeL, plusieurs circuits balisés permettent de rejoindre les villages, les bois et les vallons des environs, à pied comme à vélo.</p>`,
        },
        {
          h2: 'Le Parc naturel des Hauts-Pays',
          html: `<p>Dour est l’une des portes d’entrée du Parc naturel des Hauts-Pays, qui s’étend au sud de la commune jusqu’à la frontière. On y trouve un paysage que peu de visiteurs associent au Borinage : prairies bordées de haies, petits cours d’eau, forêts, fermes en pierre et en brique.</p>
<p>Le village de <strong>Blaugies</strong> en donne un avant-goût. Il est connu des amateurs de bière pour la Brasserie de Blaugies, une brasserie artisanale familiale dont les bières s’exportent bien au-delà de la région.</p>`,
        },
        {
          h2: 'Le Dour Festival',
          html: `<p>Chaque été, la plaine de la Machine à Feu, entre Dour et Élouges, accueille l’un des plus grands festivals de musique du pays. Pendant quelques jours, la population de la commune est multipliée. Si vous prévoyez d’y venir, notre page <a href="{{festival}}">transport pour le Dour Festival</a> rassemble les conseils pratiques.</p>`,
        },
        {
          h2: 'Venir et se déplacer à Dour',
          html: `<p>Dour est reliée à l’autoroute Mons – Valenciennes, qui met Mons, Bruxelles et le nord de la France à portée de voiture. En revanche, la commune n’a plus de gare voyageurs : les trains s’arrêtent à Saint-Ghislain ou à Mons, et la suite du trajet se fait en bus ou en voiture.</p>
<p>Pour rejoindre Dour depuis une <a href="{{stations}}">gare</a> ou un <a href="{{airport}}">aéroport</a>, ou pour vous déplacer entre les villages et les sites sans véhicule, vous pouvez faire appel à un <a href="{{chauffeur}}">chauffeur privé</a> ou, pour un groupe, à une <a href="{{coach}}">location d’autocar avec chauffeur</a>. La page <a href="{{hainaut}}">zone desservie</a> précise les communes concernées.</p>`,
        },
      ],
      related: ['festival', 'hainaut', 'chauffeur'],
    },

    /* ------------------------------------------------------------ */
    contact: {
      slug: 'contact',
      nav: 'Contact',
      card: 'Appelez-nous ou envoyez votre demande de devis par formulaire ou par e-mail.',
      title: 'Contact et devis – AutoCar Dour, 7370 Dour',
      desc: 'Contactez AutoCar Dour pour un devis de location d’autocar au départ de Dour : téléphone +32 480 217 008, formulaire en ligne ou e-mail à info@autocardour.be.',
      eyebrow: 'Téléphone, formulaire ou e-mail',
      h1: 'Contact et demande de devis',
      lead: 'Appelez-nous au <a href="tel:+32480217008">+32 480 217 008</a>, utilisez le formulaire ci-dessous ou écrivez-nous directement.',
      sections: [
        {
          h2: 'Comment nous joindre',
          html: `<p>Par téléphone : <a href="tel:+32480217008"><strong>+32 480 217 008</strong></a>. Par e-mail : <a href="mailto:info@autocardour.be">info@autocardour.be</a>. Le formulaire de cette page envoie votre demande à la même adresse e-mail, et le devis vous est confirmé par écrit.</p>
<p>Pour recevoir une réponse utile dès le premier échange, donnez-nous la date, l’heure, les adresses de départ et d’arrivée, et le nombre de passagers. Pour un <a href="{{airport}}">transfert aéroport</a>, ajoutez le numéro de vol.</p>
<p>English speakers can reach us through our English website, <a href="https://autocardour.com/contact/" hreflang="en" lang="en">autocardour.com</a>.</p>`,
        },
      ],
    },

    /* ------------------------------------------------------------ */
    thanks: {
      slug: 'merci',
      nav: 'Merci',
      noindex: true,
      plain: true,
      title: 'Demande envoyée – AutoCar Dour',
      desc: 'Votre demande de devis a bien été envoyée à AutoCar Dour.',
      eyebrow: 'Demande envoyée',
      h1: 'Merci, votre demande est bien partie',
      lead: 'Nous vous répondrons par e-mail. Si vous devez compléter votre demande, écrivez à <a href="mailto:info@autocardour.be">info@autocardour.be</a>. <a href="{{home}}">Retour à l’accueil</a>.',
    },

    /* ------------------------------------------------------------ */
    privacy: {
      slug: 'politique-de-confidentialite',
      nav: 'Confidentialité',
      plain: true,
      title: 'Politique de confidentialité – AutoCar Dour',
      desc: 'Quelles données le site autocardour.be collecte-t-il, pourquoi, et comment exercer vos droits ? La politique de confidentialité d’AutoCar Dour.',
      eyebrow: 'Vos données',
      h1: 'Politique de confidentialité',
      lead: 'Ce site collecte le strict nécessaire pour répondre à vos demandes de devis. Il n’utilise ni cookies publicitaires ni outil de suivi.',
      sections: [
        {
          h2: 'Données collectées',
          html: `<p>Lorsque vous envoyez le formulaire de devis ou un e-mail, nous recevons les informations que vous choisissez de nous transmettre : nom, adresse e-mail, numéro de téléphone éventuel, et détails du trajet (date, adresses, nombre de passagers, message).</p>
<p>Ces données servent uniquement à répondre à votre demande et, le cas échéant, à organiser le trajet. Elles ne sont ni vendues ni utilisées à des fins publicitaires.</p>`,
        },
        {
          h2: 'Hébergement et services tiers',
          html: `<p>Le site est hébergé par Netlify, qui traite également l’envoi du formulaire. Comme tout hébergeur, Netlify enregistre des données techniques de connexion, dont l’adresse IP.</p>
<p>Certaines images sont chargées depuis les serveurs d’Unsplash et de Cloudinary ; votre navigateur leur transmet alors votre adresse IP. Le site ne dépose aucun cookie de mesure d’audience ou de publicité.</p>`,
        },
        {
          h2: 'Vos droits',
          html: `<p>Conformément au Règlement général sur la protection des données (RGPD), vous pouvez demander l’accès à vos données, leur rectification ou leur suppression en écrivant à <a href="mailto:info@autocardour.be">info@autocardour.be</a>.</p>
<p>Si vous estimez que vos droits ne sont pas respectés, vous pouvez introduire une réclamation auprès de l’Autorité de protection des données, en Belgique.</p>`,
        },
      ],
    },
  },
};
