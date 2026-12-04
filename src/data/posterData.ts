export type BubbleSection =
  | 'en-tete'
  | 'etapes'
  | 'langues-regionales'
  | 'langue-etat'
  | 'resister'
  | 'bilan';

export interface PosterBubble {
  id: string;
  section: BubbleSection;
  sectionLabel: string;
  badge: string;
  title: string;
  subtitle: string;
  summary: string;
  explanation: string[];
  highlightLabel: string;
  highlightText: string;
  sourceNote?: string;
  mapNumber?: number;
}

export const POSTER_BUBBLES: PosterBubble[] = [
  {
    id: 'francophonie-274m',
    section: 'en-tete',
    sectionLabel: 'En-tête · Démographie',
    badge: '274 M',
    title: '274 millions de locuteurs dans le monde',
    subtitle: 'Une langue mondiale aux multiples accents',
    summary: 'Le français figure parmi les langues les plus parlées et apprises sur les cinq continents.',
    explanation: [
      "Longtemps cantonnée au royaume de France puis aux élites européennes, la langue française s'est diffusée à travers le monde par la colonisation, le commerce, la diplomatie et la création culturelle.",
      "Selon l'Organisation internationale de la Francophonie (OIF), le chiffre de 274 millions — issu du support de cours de référence — correspond aux estimations de 2014 ; les recensements plus récents portent ce total à plus de 320 millions de locuteurs, principalement portés par la croissance démographique en Afrique subsaharienne et au Maghreb.",
      "Aujourd'hui, le français est langue officielle ou co-officielle dans 29 États et demeure une langue de travail majeure aux Nations unies, à l'Union européenne et au Comité international olympique."
    ],
    highlightLabel: 'Le saviez-vous ?',
    highlightText:
      "Plus de 60 % des francophones quotidiens vivent aujourd'hui sur le continent africain, faisant de la francophonie un espace linguistique pluriel en constante évolution.",
    sourceNote: 'OIF — La langue française dans le monde (chiffre du cours à actualiser)'
  },
  {
    id: 'gaule-romaine',
    section: 'en-tete',
    sectionLabel: 'Origines · Antiquité',
    badge: '52 av. J.-C.',
    title: 'La Gaule devient romaine',
    subtitle: 'La conquête de César et le substrat celtique du gallo-roman',
    summary: 'Après la chute d’Alésia, le latin parlé des soldats et marchands s’implante durablement en Gaule.',
    explanation: [
      "En 52 av. J.-C., la défaite de Vercingétorix à Alésia scelle l'intégration de la Gaule à l'Empire romain. Les élites gauloises adoptent le latin pour accéder au droit, à l'administration et au commerce, tandis que les campagnes parlent le latin vulgaire (sermo vulgaris) des légionnaires et colons.",
      "Selon Tsiuri Akhvlediani (2024), l'ancien français conserve près de trois cents mots d'origine celtique — notamment dans le lexique agricole et de nombreux noms de villes françaises comme Paris, Reims, Poitiers, Amiens ou Angers.",
      "Jean Le Dû rappelle également un héritage celtique frappant : la numération vigésimale (par vingtaines), visible dans « soixante-dix », « quatre-vingts » ou l'hospice parisien des Quinze-Vingts (300 places), et le fait qu'en breton la langue française se dise encore « ar galleg » (littéralement « le gaulois »)."
    ],
    highlightLabel: 'Empreintes gauloises & toponymes',
    highlightText:
      'Toponymes et lexique : Paris, Reims, Poitiers, Amiens, Angers ; chêne, charrue, chemin, balai (gaulois balano-), roue (roto-) et le système « quatre-vingts ».',
    sourceNote: 'Akhvlediani, T. (2024) · Le Dû, J., The Celtic Element in Gallo-Romance Dialect Areas'
  },
  {
    id: 'etape-52av',
    section: 'etapes',
    sectionLabel: 'Les étapes de l’histoire',
    badge: '52 av. J.-C.',
    title: 'Rome conquiert la Gaule',
    subtitle: 'Du latin classique normé au latin populaire oral',
    summary: 'La romanisation transforme durablement le paysage linguistique de l’actuelle France.',
    explanation: [
      "Avant l'arrivée de Rome, le territoire correspondait à une mosaïque de parlers celtiques (le gaulois), complétés par le grec à Marseille, l'aquitain au sud-ouest (ancêtre du basque) et le ligure au sud-est.",
      "La romanistique distingue le latin classique littéraire (Ier s. av. J.-C. – IIe s. apr. J.-C., aux normes strictes) du latin vulgaire (IIIe–VIIe s.), marqué par une morphologie simplifiée, une syntaxe moins rigide et un abondant vocabulaire conversationnel.",
      "C'est ce latin oral, mêlé aux habitudes articulatoires des Gaulois — comme l'affaiblissement des consonnes intervocaliques ou la lénition celtique étudiée par Jean Le Dû — qui prépare la naissance du gallo-roman."
    ],
    highlightLabel: 'Du latin classique au latin populaire',
    highlightText:
      'Là où le latin classique disait « equus » (cheval) ou « edere » (manger), le latin populaire en Gaule préférait « caballus » (→ cheval) et « manducare » (→ manger), ainsi que ciel, terre, soleil, frère, sœur.',
    sourceNote: 'Akhvlediani, T. (2024), Chronological variability of the French language'
  },
  {
    id: 'etape-3e-8e',
    section: 'etapes',
    sectionLabel: 'Les étapes de l’histoire',
    badge: 'IIIe–VIIIe s.',
    title: 'Naissance de la langue romane',
    subtitle: 'Gallo-roman, substrat gaulois et superstrat germanique',
    summary: 'Le latin parlé se métamorphose en proto-roman (VIIe–VIIIe s.) au contact des peuples germaniques.',
    explanation: [
      "À partir du IIIe siècle, l'effritement de l'Empire affaiblit la norme scolaire latine : chaque région développe ses propres évolutions phonétiques, menant au VIIe–VIIIe siècle à une phase « proto-romane » ou gallo-romane.",
      "Dès le latin populaire puis lors de l'installation des Francs au Ve siècle, un large fonds germanique pénètre la langue, principalement dans le domaine militaire et féodal (guerre, garde, heaume), tout en enrichissant l'expression des émotions et des couleurs.",
      "Au VIIIe siècle, le fossé est tel entre le latin écrit des clercs et la langue parlée du peuple que l'Église autorise les sermons en « langue romane rustique » lors du concile de Tours en 813."
    ],
    highlightLabel: 'Mots hérités du francique (superstrat)',
    highlightText:
      'Guerre, garde, heaume, bleu, blanc, jardin, danser, choisir, orgueil, honte — sans oublier la consonne « h » aspirée.',
    sourceNote: 'Akhvlediani, T. (2024), Chronological variability of the French language'
  },
  {
    id: 'etape-842',
    section: 'etapes',
    sectionLabel: 'Les étapes de l’histoire',
    badge: '842',
    title: 'Les Serments de Strasbourg',
    subtitle: 'Premier document écrit en langue romane',
    summary: 'Un serment politique qui acte officiellement la naissance écrite d’une langue distincte du latin.',
    explanation: [
      "Le 14 février 842, deux petits-fils de Charlemagne, Charles le Chauve et Louis le Germanique, s'allient contre leur frère Lothaire. Pour être compris par les soldats de l'autre camp, chacun prononce son serment dans la langue vernaculaire de l'armée alliée.",
      "L'historien Nithard transcrit ces paroles en « romana lingua » et en « teudisca lingua ». Quarante ans plus tard, en 882, apparaît le premier texte littéraire en langue romane : la « Cantilène de sainte Eulalie ».",
      "Ces deux monuments du IXe siècle attestent que le gallo-roman s'est définitivement détaché du latin pour devenir un système linguistique autonome."
    ],
    highlightLabel: 'Extrait authentique (842) & jalon de 882',
    highlightText:
      '« Pro Deo amur et pro christian poblo et nostro commun salvament... » (842), suivi dès 882 de la Séquence ou Cantilène de sainte Eulalie.',
    sourceNote: 'Akhvlediani, T. (2024), Chronological variability of the French language'
  },
  {
    id: 'etape-9e-13e',
    section: 'etapes',
    sectionLabel: 'Les étapes de l’histoire',
    badge: 'IXe–XIIIe s.',
    title: 'L’ancien et le moyen français',
    subtitle: 'Des dialectes médiévaux à l’essor du francien écrit',
    summary: 'De la diversité dialectale synthétique (IXe–XIIIe s.) vers une langue littéraire analytique (XIVe–XVe s.).',
    explanation: [
      "Du IXe au XIIIe siècle, l'ancien français fonctionne comme un système grammatical synthétique (déclinaison à deux cas) et vit à travers une mosaïque de dialectes d'oïl (picard, normand, champenois, wallon, poitevin) face aux parlers d'oc au Sud.",
      "Aux XIVe–XVe siècles (moyen français), la langue devient majoritairement analytique (recours accru aux prépositions et à l'ordre des mots) et le dialecte « francien » d'Île-de-France s'impose peu à peu autour de Paris, centre politique et culturel.",
      "Les genres en prose, les chroniques, la poésie lyrique (Guillaume de Machaut, Jean Froissart, Antoine de La Sale) et les premières grandes traductions savantes du latin forgent un fonds durable de termes juridiques, philosophiques et scientifiques."
    ],
    highlightLabel: 'Langue d’oïl, langue d’oc & essor du francien',
    highlightText:
      'Dante classait ces parlers selon leur façon de dire « oui » (« oïl » au Nord, « òc » au Sud). Aux XIVe–XVe siècles, le francien parisien devient le creuset de la langue écrite commune.',
    sourceNote: 'Akhvlediani, T. (2024) · Viaut, A. (2020)'
  },
  {
    id: 'etape-1539',
    section: 'etapes',
    sectionLabel: 'Les étapes de l’histoire',
    badge: '1539',
    title: 'François Ier et l’ordonnance de Villers-Cotterêts',
    subtitle: 'Le français devient langue d’État et langue de la Renaissance',
    summary: 'Un tournant politique majeur qui remplace le latin par le « langage maternel françois ».',
    explanation: [
      "En août 1539, le roi François Ier signe au château de Villers-Cotterêts l'ordonnance sur le fait de justice : ses articles 110 et 111 imposent le « langage maternel françois » dans tous les actes notariés et jugements, écartant à la fois le latin et les langues régionales.",
      "Au XVIe siècle (français préclassique / de la Renaissance), la langue s'affirme aussi dans la religion, la philosophie et les sciences. L'humanisme et les arts enrichissent massivement son lexique.",
      "Comme le souligne Akhvlediani (2024), cette époque emprunte encore volontiers aux dialectes et parlers régionaux des mots passés dans le français commun : « abeille » (provençal), « hisser » (normand/maritime), « avalanche » et « glacier » (alpin/savoyard)."
    ],
    highlightLabel: 'Article 111 (1539) & apports dialectaux du XVIe s.',
    highlightText:
      '« ...prononcez, enregistrez et delivrez aux parties en langage maternel françois et non autrement. » Au même siècle entrent abeille, hisser, avalanche et glacier.',
    sourceNote: 'Akhvlediani, T. (2024) · Intamart, K. (2026)'
  },
  {
    id: 'etape-17e',
    section: 'etapes',
    sectionLabel: 'Les étapes de l’histoire',
    badge: 'XVIIe s.',
    title: 'L’Académie française (1635) et le bon usage',
    subtitle: 'Purisme, grammaire rationnelle et normalisation classique',
    summary: 'Fondée par Richelieu, l’institution codifie l’orthographe, le lexique et la norme du français classique.',
    explanation: [
      "Aux XVIIe–XVIIIe siècles s'établit la norme du français classique sous l'impulsion des campagnes puristes inspirées par François de Malherbe : il s'agit d'épurer la langue des « familiarismes » et des « dialectismes ».",
      "En 1635, Richelieu officialise l'Académie française, chargée de publier le Dictionnaire de l'Académie (1694). Parallèlement, la Grammaire générale et raisonnée de Port-Royal (Antoine Arnauld et Claude Lancelot, 1660) systématise la grammaire française.",
      "Les grammairiens distinguent désormais le « bon usage » (celui de la cour et des meilleurs auteurs) du « mauvais usage », fixant des règles qui régissent encore largement le français contemporain."
    ],
    highlightLabel: 'Codification savante (XVIIe–XVIIIe s.)',
    highlightText:
      'Malherbe, Vaugelas, la Grammaire de Port-Royal (Arnauld & Lancelot) et le Dictionnaire de l’Académie consacrent l’opposition entre « bon usage » et « mauvais usage ».',
    sourceNote: 'Akhvlediani, T. (2024), Chronological variability of the French language'
  },
  {
    id: 'lang-breton',
    section: 'langues-regionales',
    sectionLabel: 'Les langues régionales · 1',
    badge: '1 · Breton',
    title: 'Breton (Brezhoneg)',
    subtitle: 'Langue celtique et continuum gallo-roman atlantique',
    summary: 'Unique langue celtique parlée sur le continent européen, vivifiée par les écoles immersives.',
    explanation: [
      "Langue celtique brittonique apportée en Armorique entre le IVe et le VIe siècle, le breton partage aussi — comme le démontrent les atlas géolinguistiques (ALF, ALBB, NALBB) analysés par Jean Le Dû — un ancien fonds de continuité avec les parlers de l'Ouest et du Sud de la Gaule, antérieur à l'expansion du français central.",
      "Cette parenté aréale s'observe dans des mots et structures partagés entre breton et occitan, comme brenn / bran (son du blé), gwern / vernhe (aulne, marais), taol / taula (table), rod / ròda (roue, du gaulois roto-) ou les noms de jours merher / dimècres (dies mercurii).",
      "Réprimé à l'école au XIXe–XXe siècle, le breton connaît aujourd'hui un renouveau grâce au réseau immersif Diwan (1977), aux panneaux bilingues, au Fest-Noz et à la création numérique."
    ],
    highlightLabel: 'Échos celtiques & traits grammaticaux',
    highlightText:
      'Mutations initiales (« tad » père → « e dad ») et numération vigésimale : « dek ha tri-ugent » (70 = 10 + 3×20) et « pevar-ugent » (80 = 4×20), parallèle à « soixante-dix » et « quatre-vingts ».',
    sourceNote: 'Le Dû, J., The Celtic Element in Gallo-Romance Dialect Areas (ALF / NALBB)',
    mapNumber: 1
  },
  {
    id: 'lang-flamand',
    section: 'langues-regionales',
    sectionLabel: 'Les langues régionales · 2',
    badge: '2 · Flamand',
    title: 'Flamand occidental (Vlaemsch)',
    subtitle: 'Langue germanique du nord de la France',
    summary: 'Un parler bas-francique ancré dans le Westhoek entre Dunkerque, Cassel et Bailleul.',
    explanation: [
      "Le flamand occidental appartient à la famille des langues germaniques et constitue historiquement la langue vernaculaire de la Flandre maritime (Westhoek) avant son rattachement progressif à la France au XVIIe siècle.",
      "Dans la nomenclature administrative étudiée par Alain Viaut (2020), il figure parmi les « langues régionales » de l'Éducation nationale puis parmi les « langues de France » reconnues par la DGLFLF (2001) en raison de son ancrage historique antérieur à la diffusion du français commun.",
      "Malgré le recul de sa transmission familiale au XXe siècle, il survit dans la toponymie (-kerque, -brouck, -zeele), les associations culturelles, l'enseignement bilingue et la signalétique municipale."
    ],
    highlightLabel: 'Traces dans la géographie du Nord',
    highlightText:
      '« Dunkerque » signifie « l’église des dunes » (Duinkerke) et « Hazebrouck » évoque « le marais aux lièvres » (Hazebroek).',
    sourceNote: 'Viaut, A. (2020), Glottopol 34 · Intamart, K. (2026)',
    mapNumber: 2
  },
  {
    id: 'lang-alsacien',
    section: 'langues-regionales',
    sectionLabel: 'Les langues régionales · 3',
    badge: '3 · Alsacien',
    title: 'Alsacien (Elsässisch)',
    subtitle: 'Parlers alémaniques et franciques du Rhin',
    summary: 'Une langue germanique marquée par le va-et-vient historique entre France et Allemagne.',
    explanation: [
      "L'alsacien regroupe un ensemble de dialectes germaniques (alémaniques au centre et au sud, franciques au nord) parlés en Alsace et en Moselle germanophone.",
      "Comme le souligne Kantapon Intamart (2026), les changements répétés de souveraineté (1648, 1871, 1918, 1940, 1945) et la stigmatisation révolutionnaire des langues frontalières — déjà dénoncée par Bertrand Barère en 1794 — ont nourri une diglossie complexe avec le français et l'allemand standard.",
      "Aujourd'hui, l'alsacien reste l'une des langues régionales les plus vivantes de l'Hexagone grâce au théâtre, à la parité horaire scolaire (50 % / 50 %), aux plaques bilingues et aux créateurs sur YouTube et les réseaux sociaux."
    ],
    highlightLabel: 'Une langue pont entre deux cultures',
    highlightText:
      'Des chaînes vidéo culinaires et humoristiques en alsacien rajeunissent l’usage du dialecte, au-delà des générations aînées.',
    sourceNote: 'Intamart, K. (2026) · Viaut, A. (2020)',
    mapNumber: 3
  },
  {
    id: 'lang-occitan',
    section: 'langues-regionales',
    sectionLabel: 'Les langues régionales · 4',
    badge: '4 · Occitan',
    title: 'Occitan (Lenga d’òc)',
    subtitle: 'La grande langue romane du Midi et son héritage gallo-roman',
    summary: 'Parlé historiquement sur près d’un tiers de la France, berceau de la poésie des troubadours.',
    explanation: [
      "Issu du latin parlé dans le sud de la Gaule, l'occitan couvre un vaste tiers méridional (gascon, languedocien, provençal, auvergnat, limousin, vivaro-alpin) et a rayonné dans toute l'Europe médiévale grâce aux troubadours.",
      "Sur le plan géolinguistique, Jean Le Dû montre que l'occitan et le breton ont tous deux conservé des archaïsmes et radicaux celtiques refoulés au centre par le français parisien : vèrna/vernhe (aulne), bran (son), bugada (lessive), cadièra (chaise) ou disul/dimècres.",
      "Aujourd'hui, les écoles immersives Calandretas (1979), le reggae-hip-hop engagé de Massilia Sound System, le streaming de jeux vidéo sur Twitch et la signalétique bilingue (étudiée notamment à Toulouse par Amos, 2017) maintiennent sa visibilité."
    ],
    highlightLabel: 'Parenté romane et vitalité urbaine',
    highlightText:
      '« Bonjorn, cossí anatz ? » — à Toulouse et dans tout le Midi, panneaux bilingues, Calandretas et streamers Twitch réinscrivent l’occitan dans la ville moderne.',
    sourceNote: 'Le Dû, J. · Intamart, K. (2026), Journal of Language and Culture, 45(1)',
    mapNumber: 4
  },
  {
    id: 'lang-basque',
    section: 'langues-regionales',
    sectionLabel: 'Les langues régionales · 5',
    badge: '5 · Basque',
    title: 'Basque (Euskara)',
    subtitle: 'Un isolat linguistique antérieur aux langues indo-européennes',
    summary: 'La plus ancienne langue vivante d’Europe occidentale, sans parenté connue avec aucune autre.',
    explanation: [
      "Le basque est une énigme fascinante pour les linguistes : ce n'est ni une langue romane, ni une langue celtique, ni même une langue indo-européenne. Ses racines plongent dans l'Antiquité aquitaine, bien avant l'arrivée du latin dans les Pyrénées.",
      "Parlé au Pays basque nord (Iparralde : Labourd, Basse-Navarre, Soule) ainsi qu'au nord de l'Espagne, l'euskara possède une grammaire ergative et un système de déclinaisons et d'auxiliaires verbaux d'une grande finesse.",
      "Grâce au mouvement des écoles immersives Ikastolak (Seaska dès 1969) et à une mobilisation citoyenne forte, la courbe de locuteurs jeunes progresse activement."
    ],
    highlightLabel: 'Un vocabulaire sans cousin latin',
    highlightText:
      'Egun on (bonjour), eskerrik asko (merci beaucoup), etxe (maison), ur (eau), mendi (montagne) : des mots millénaires totalement distincts du latin.',
    mapNumber: 5
  },
  {
    id: 'lang-corse',
    section: 'langues-regionales',
    sectionLabel: 'Les langues régionales · 6',
    badge: '6 · Corse',
    title: 'Corse (Corsu)',
    subtitle: 'Langue romane insulaire et chants polyphoniques',
    summary: 'Une langue vivante étroitement liée à l’histoire méditerranéenne et à la transmission orale.',
    explanation: [
      "Le corse est une langue romane proche des parlers italo-romans (en particulier du toscan médiéval), façonnée par l'histoire génoise puis française de l'île depuis 1768.",
      "Sa vitalité culturelle repose fortement sur l'oralité et sur la polyphonie traditionnelle (la paghjella, inscrite à l'UNESCO), portée sur la scène internationale par des ensembles tels qu'A Filetta depuis le renouveau du « Riacquistu ».",
      "Enseigné de l'école primaire à l'Université de Corse (Corte), le corse bénéficie aussi de cursus paritaires et d'une forte présence dans l'espace public insulaire."
    ],
    highlightLabel: 'Le Riacquistu culturel',
    highlightText:
      '« A lingua hè l’anima d’un populu » (« La langue est l’âme d’un peuple ») — portée par les groupes polyphoniques comme A Filetta.',
    sourceNote: 'Intamart, K. (2026), One and indivisible?, Journal of Language and Culture, 45(1)',
    mapNumber: 6
  },
  {
    id: 'etat-1539',
    section: 'langue-etat',
    sectionLabel: 'Une langue d’État · 1539',
    badge: '1539',
    title: 'Villers-Cotterêts : la centralisation royale',
    subtitle: 'Du latin administratif à l’unité du royaume',
    summary: 'L’édit de 1539 jette les bases juridiques de la primauté du français dans l’appareil d’État.',
    explanation: [
      "Au XVIe siècle, le royaume de France parle encore une multitude de langues, tandis que l'administration et la justice utilisent le latin. En imposant le « langage maternel françois » dans les actes officiels, François Ier unifie le langage du pouvoir royal.",
      "À court terme, la population continue de parler ses langues régionales au quotidien ; mais pour les notaires, les juges et les élites urbaines, la maîtrise du français devient indispensable.",
      "Aujourd'hui encore, l'ordonnance de Villers-Cotterêts est le plus ancien texte législatif français toujours partiellement en vigueur."
    ],
    highlightLabel: 'Impact à long terme',
    highlightText:
      "Ce qui visait d'abord à écarter le latin devint progressivement le socle de l'exclusivité du français dans les institutions publiques.",
    sourceNote: 'Intamart, K. (2026) · Akhvlediani, T. (2024)'
  },
  {
    id: 'etat-1794',
    section: 'langue-etat',
    sectionLabel: 'Une langue d’État · 1794',
    badge: '1794',
    title: 'La Révolution et le rapport Grégoire',
    subtitle: 'Des traductions girondines à la croisade jacobine contre les « patois »',
    summary: 'La Révolution associe l’unité linguistique à la citoyenneté et stigmatise les parlers locaux.',
    explanation: [
      "Au début de la Révolution, les Girondins traduisent d'abord les décrets en breton, basque, allemand ou italien pour informer les provinces. Mais dès la prise de pouvoir jacobine, l'unité linguistique devient une exigence politique vitale.",
      "En janvier 1794, Bertrand Barère dénonce devant la Convention les langues régionales comme alliées de la contre-révolution (« le fédéralisme et la superstition parlent bas-breton... »). En juin 1794, l'abbé Grégoire remet son « Rapport sur la nécessité et les moyens d'anéantir les patois » après avoir constaté que seuls 3 millions de Français sur 25 parlent le français courant.",
      "C'est ainsi que s'installe la hiérarchie péjorative du mot « patois » face au neutre « dialecte », amorçant une « glottophobie » durable (Blanchet, 2016)."
    ],
    highlightLabel: 'Barère & Grégoire (1794)',
    highlightText:
      'À la différence des linguistes qui parlent de « dialectes », la rhétorique jacobine impose le terme dévalorisant de « patois » pour justifier l’uniformisation républicaine.',
    sourceNote: 'Intamart, K. (2026), One and indivisible?, Journal of Language and Culture, 45(1)'
  },
  {
    id: 'etat-1880s',
    section: 'langue-etat',
    sectionLabel: 'Une langue d’État · Années 1880',
    badge: '1880s',
    title: 'Les lois Jules Ferry et la diglossie scolaire',
    subtitle: '« Le symbole », les chemins de fer et l’effondrement de la transmission',
    summary: 'L’école gratuite, laïque et obligatoire généralise le français sur tout le territoire.',
    explanation: [
      "En 1881–1882, les lois Jules Ferry rendent l'école primaire gratuite, laïque et obligatoire. Les élèves surpris à parler leur langue maternelle reçoivent « le symbole » (un sabot, un jeton ou une ardoise) qu'ils doivent porter jusqu'à dénoncer un camarade.",
      "Comme l'analysent les sociolinguistes (Ferguson, 1959 ; Gardy & Lafont, 1981), cette politique crée une situation de « diglossie » : le français occupe la sphère « haute » (école, État, promotion sociale) tandis que la langue régionale est reléguée à la sphère « basse » et privée.",
      "Combinée au service militaire et aux chemins de fer, cette pression brise la transmission familiale au XXe siècle — un recul quantifié en France par l'enquête INSEE/INED de Héran, Filhon et Deprez (2002)."
    ],
    highlightLabel: 'Du « symbole » à la rupture familiale',
    highlightText:
      'Héran, Filhon et Deprez (2002) ont montré comment des générations de parents ont cessé de transmettre leur langue maternelle par crainte d’handicaper leurs enfants à l’école.',
    sourceNote: 'Intamart, K. (2026), One and indivisible? (citant Héran et al., 2002 & Blanchet, 2016)'
  },
  {
    id: 'etat-1992-2008',
    section: 'langue-etat',
    sectionLabel: 'Une langue d’État · De 1951 à 2008',
    badge: '1992 · 2008',
    title: 'De « langue régionale » à « langue de France »',
    subtitle: 'Loi Deixonne (1951), DGLFLF (2001) et articles 2 & 75-1',
    summary: 'Comment le droit français nomme et encadre les langues sans créer de droit opposable.',
    explanation: [
      "Alain Viaut (2020) retrace le passage progressif du lexique officiel : « langues et dialectes locaux » dans la loi Deixonne (1951), première apparition juridique de « langue régionale » dans une circulaire de 1966, puis consécration des « langues de France » par le décret de 2001 (DGLFLF), inspiré des rapports de Guy Carcassonne (1998) et Bernard Cerquiglini (1999).",
      "Ce concept de « langues de France » englobe désormais aussi les langues d'oïl (picard, gallo, normand...), le franco-provençal, les langues d'Outre-mer (créoles, tahitien, kanak...) et des langues historiques non territoriales (arabe dialectal, berbère, yiddish, romani) — car selon Cerquiglini, « le vrai territoire d'une langue est le cerveau de ceux qui la parlent ».",
      "Pourtant, la révision de 1992 (« La langue de la République est le français », art. 2) puis l'article 75-1 en 2008 (« patrimoine de la France ») restent asymétriques : le Conseil constitutionnel (décision QPC de mai 2011) a confirmé que l'art. 75-1 ne crée ni droit ni liberté constitutionnelle, contrairement au modèle co-officiel espagnol de 1978."
    ],
    highlightLabel: 'Patrimoine sans droit garanti (Lagarde, 2020)',
    highlightText:
      'Article 2 (1992) vs Article 75-1 (2008) : protéger les langues comme « patrimoine » les place symboliquement au musée sans accorder de droits linguistiques individuels opposables.',
    sourceNote: 'Viaut, A. (2020), Glottopol 34 · Intamart, K. (2026)'
  },
  {
    id: 'etat-1999-2021',
    section: 'langue-etat',
    sectionLabel: 'Une langue d’État · Débats actuels',
    badge: '1999 · 2021',
    title: 'Charte européenne (1999) et loi Molac (2021)',
    subtitle: 'Les censures du Conseil constitutionnel face aux langues minoritaires',
    summary: 'Deux épisodes contemporains révèlent la tension entre indivisibilité républicaine et pluralité.',
    explanation: [
      "En 1999, la France signe la Charte européenne des langues régionales ou minoritaires, mais le Conseil constitutionnel (décision n° 99-412 DC du 15 juin 1999) juge ses engagements contraires à l'article 1er et à l'article 2 de la Constitution : elle ne reconnaît pas de droits collectifs à des groupes linguistiques.",
      "En 2021, le Parlement adopte la loi Molac (première grande loi dédiée depuis 1951), ouvrant la voie au financement public des écoles immersives et à la reconnaissance des signes diacritiques régionaux.",
      "Mais le Conseil constitutionnel censure partiellement la loi sur deux points emblématiques : l'immersion dans l'enseignement public — jugée incompatible avec l'article 2 — et l'usage officiel de diacritiques comme le « ñ » breton du prénom Fañch à l'état civil."
    ],
    highlightLabel: 'Décision 99-412 DC & affaire du « ñ » breton',
    highlightText:
      'À la différence de l’Espagne (Constitution de 1978) ou du Royaume-Uni (Welsh Language Act de 1993), la jurisprudence française refuse toute co-officialité territoriale.',
    sourceNote: 'Viaut, A. (2020), Glottopol 34 · Intamart, K. (2026)'
  },
  {
    id: 'revivre-ecoles',
    section: 'resister',
    sectionLabel: 'Résister et revivre',
    badge: '1977 · 1979',
    title: 'Les écoles immersives et l’espace public',
    subtitle: 'Seaska, La Bressola, Diwan, Calandretas et signalétique bilingue',
    summary: 'Des réseaux associatifs et des actions citoyennes réinventent la transmission et la visibilité.',
    explanation: [
      "Face aux limites de l'enseignement optionnel ou même de la « parité horaire » (50/50) dans le public, des parents ont fondé des réseaux associatifs immersifs : Seaska au Pays basque (1969), La Bressola en Catalogne Nord (1976), Diwan en Bretagne (1977) et les Calandretas en Occitanie (1979).",
      "Leurs élèves obtiennent d'excellents résultats scolaires tout en devenant bilingues actifs, même si ces écoles dépendent encore largement de financements associatifs précaires.",
      "Dans les rues, la résistance passe aussi par les panneaux bilingues officiels (avec toponyme français INSEE et forme locale, décrit par Viaut 2020) et parfois par une « guérilla sémiotique » consistant à barrer à la peinture le nom français dominant."
    ],
    highlightLabel: 'Immersion & paysage linguistique',
    highlightText:
      '« Diwan » (le germe) et « Calandreta » (la petite alouette) symbolisent cette réappropriation scolaire, prolongée jusque sur les panneaux routiers.',
    sourceNote: 'Intamart, K. (2026) · Viaut, A. (2020)'
  },
  {
    id: 'revivre-festnoz',
    section: 'resister',
    sectionLabel: 'Résister et revivre',
    badge: 'UNESCO',
    title: 'Fest-Noz, polyphonies et scènes contemporaines',
    subtitle: 'Quand la culture vivante redonne prestige aux langues régionales',
    summary: 'Inscrit à l’UNESCO en 2012, le Fest-Noz incarne une transmission festive et intergénérationnelle.',
    explanation: [
      "Signifiant « fête de nuit » en breton, le Fest-Noz réunit toutes les générations autour des danses collectives (gavotte, an dro, plinn) et du chant à répondre (kan ha diskan). Son inscription au patrimoine culturel immatériel de l'UNESCO en 2012 a légitimé le breton sur la scène internationale.",
      "Ce renouveau culturel dépasse largement le folklore : en Corse, des ensembles polyphoniques comme A Filetta portent la langue dans les salles de concert mondiales.",
      "En Occitanie, des groupes comme Massilia Sound System mêlent occitan, reggae et hip-hop pour ancrer la langue dans la culture urbaine populaire et contemporaine."
    ],
    highlightLabel: 'Du kan ha diskan au reggae occitan',
    highlightText:
      'Du Fest-Noz breton à A Filetta en Corse et à Massilia Sound System à Marseille, la musique brise l’image purement rurale des langues régionales.',
    sourceNote: 'Intamart, K. (2026), One and indivisible?, Journal of Language and Culture, 45(1)'
  },
  {
    id: 'revivre-nouveaux',
    section: 'resister',
    sectionLabel: 'Résister et revivre',
    badge: 'Sociolinguistique',
    title: 'Les « nouveaux locuteurs » et le néo-breton',
    subtitle: 'La langue comme « acte d’identité » et débats d’authenticité',
    summary: 'Des locuteurs urbains et instruits choisissent d’apprendre une langue qu’ils n’ont pas héritée.',
    explanation: [
      "Alors que la transmission familiale s'est interrompue, les « nouveaux locuteurs » (nouveaux / néo-locuteurs) apprennent la langue régionale à l'école immersive, à l'université ou en cours du soir. Comme le montre Vassberg (1993), parler la langue devient un « acte d'identité » conscient.",
      "Cette dynamique entraîne toutefois des débats sociolinguistiques analysés par Costa (2015) et Sauvage (2020) : les nouveaux locuteurs, souvent urbains, pratiquent une variété standardisée (comme le « néo-breton »), parfois éloignée du parler dialectal des aînés ruraux.",
      "Concilier la légitimité des locuteurs traditionnels et l'énergie créative des nouveaux locuteurs est l'un des défis majeurs de la revitalisation contemporaine."
    ],
    highlightLabel: 'Entre norme scolaire et parler vernaculaire',
    highlightText:
      'Le passage d’une langue subie ou héritée à une langue choisie transforme la sociologie des locuteurs, tout en posant la question de l’authenticité linguistique.',
    sourceNote: 'Intamart, K. (2026) (citant Vassberg, 1993 ; Costa, 2015 ; Sauvage, 2020)'
  },
  {
    id: 'revivre-internet',
    section: 'resister',
    sectionLabel: 'Résister et revivre',
    badge: 'Ère numérique',
    title: 'Sur Internet : applis, YouTube, TikTok et Twitch',
    subtitle: 'Dépoussiérer les langues régionales grâce à la culture numérique',
    summary: 'Applications, tutoriels, vidéos courtes et streaming de jeux vidéo créent de nouvelles communautés.',
    explanation: [
      "Le numérique brise l'isolement géographique des locuteurs : l'application mobile Breton M(A)L, les claviers prédictifs et Wikipédia en breton facilitent la lecture et l'écriture au quotidien.",
      "Sur les plateformes vidéo, la relève est créative : des chaînes YouTube proposent des recettes de cuisine en alsacien, des créateurs publient des vidéos humoristiques en basque sur TikTok, tandis que des streamers jouent aux jeux vidéo en direct en occitan sur Twitch.",
      "Ces formats détendent la relation à la langue en montrant qu'elle peut servir à tout dire — du jeu vidéo à l'humour — loin des manuels figés."
    ],
    highlightLabel: 'Vitalité numérique au XXIe siècle',
    highlightText:
      'Breton M(A)L, cuisine alsacienne sur YouTube, TikTok en basque et gaming sur Twitch en occitan : les réseaux sociaux recréent un bain linguistique actif.',
    sourceNote: 'Intamart, K. (2026), One and indivisible?, Journal of Language and Culture, 45(1)'
  },
  {
    id: 'bilan-avantages',
    section: 'bilan',
    sectionLabel: 'Avantages et défis',
    badge: 'Avantages',
    title: 'Les atouts de la diversité linguistique',
    subtitle: 'Patrimoine précieux, identité forte et richesse culturelle',
    summary: 'Repenser l’identité française comme plurielle plutôt qu’exclusive enrichit toute la société.',
    explanation: [
      "Un patrimoine précieux : chaque langue porte une mémoire écologique, littéraire et toponymique irremplaçable — comme le montrent les atlas dialectaux (Le Dû) révélant les strates celtiques, romanes et germaniques de la France.",
      "Une identité forte et apaisée : comme le conclut Intamart (2026), les langues régionales ne menacent pas l'unité de la République ; leur reconnaissance permet au contraire de passer d'un universalisme uniformisant à une unité démocratique plurielle.",
      "Une richesse culturelle et cognitive : le bilinguisme développe la souplesse intellectuelle des jeunes générations et nourrit une création musicale, théâtrale et numérique originale."
    ],
    highlightLabel: 'Une et plurielle à la fois',
    highlightText:
      'Parler le français et une langue régionale, c’est relier la citoyenneté commune à l’épaisseur historique et culturelle des territoires.',
    sourceNote: 'Intamart, K. (2026) · Viaut, A. (2020) · Le Dû, J.'
  },
  {
    id: 'bilan-defis',
    section: 'bilan',
    sectionLabel: 'Avantages et défis',
    badge: 'Défis',
    title: 'Les défis contemporains à relever',
    subtitle: 'Recul des locuteurs, statut juridique fragile et financements limités',
    summary: 'Sans droits effectifs ni moyens pérennes, la reconnaissance symbolique ne suffit pas.',
    explanation: [
      "Moins de locuteurs : l'Atlas UNESCO classe la majorité des langues régionales de France comme « en danger », en raison du vieillissement des locuteurs natifs et de l'érosion documentée par Héran, Filhon et Deprez (2002).",
      "Un statut juridique fragile : l'article 75-1 (« patrimoine ») reste subordonné à l'article 2 (Décision QPC 2011-130), la Charte européenne demeure non ratifiée et la loi Molac a été partiellement censurée — maintenant l'idée de « patrimoine sans droit » (Lagarde, 2020).",
      "Des écoles peu financées : les réseaux associatifs immersifs (Seaska, La Bressola, Diwan, Calandretas) affichent d'excellents résultats pédagogiques mais restent financièrement précaires, tributaires des cotisations parentales et des élus locaux."
    ],
    highlightLabel: 'De « patrimoine » à « droit vivant »',
    highlightText:
      'L’enjeu central reste de passer d’une protection muséale à des moyens stables de scolarisation, de formation d’enseignants et de visibilité publique.',
    sourceNote: 'Intamart, K. (2026) · Viaut, A. (2020)'
  }
];
