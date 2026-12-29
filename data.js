/* Contenu de Mon chemin : séances, routine du soir, étapes du Coran, sources. Aucune donnée personnelle ici. */
window.ELAN = {
  sport: {
    objectif: 3,
    repos: 90,
    photos: { abd: 2, abdos: 2, add: 2, epaules: 2, gainage: 1, hip: 2, legcurl: 2, legext: 2, negative: 2, pecs: 2, pompes: 2, pont: 2, presse: 2, reverse: 2, rowing: 2, superman: 2, suspension: 1, tenue: 1, tirage: 2, traction: 2, triceps: 2 }, // img/<id>-1.jpg (départ), -2.jpg (arrivée)
    blocs: [
      { nom: 'Fondation', txt: 'Tu trouves tes charges et tu soignes le geste. Chaque série finit avec 2 répétitions encore possibles.' },
      { nom: 'Construction', txt: 'Une série de plus sur les deux premiers exercices. Le volume monte, le geste reste propre.' },
      { nom: 'Intensité', txt: 'Plus lourd sur les gros exercices du début : 6 à 10 répétitions. Le travail de traction garde ses fourchettes.' }
    ],
    seances: {
      A: { nom: 'Bas du corps', duree: 55, genou: true, exos: [
        { id: 'hip', nom: 'Hip thrust', series: 4, min: 8, max: 12, pas: 5, depart: 20, astuce: 'Menton rentré, pousse dans les talons, serre les fessiers une seconde en haut.' },
        { id: 'presse', nom: 'Presse à cuisses', series: 3, min: 10, max: 12, pas: 5, depart: 40, astuce: 'Descends tant que le bas du dos reste collé au siège. Ne verrouille pas les genoux en haut.' },
        { id: 'legcurl', nom: 'Leg curl assis', series: 3, min: 10, max: 15, pas: 2.5, depart: 15, astuce: 'Plie vite, freine le retour sur 2 secondes.' },
        { id: 'legext', nom: 'Leg extension', series: 3, min: 12, max: 15, pas: 2.5, depart: 10, astuce: 'Léger et contrôlé. La moindre douleur au genou : tu allèges ou tu passes.' },
        { id: 'abd', nom: 'Abducteurs', series: 3, min: 12, max: 20, pas: 2.5, depart: 20, astuce: 'Buste droit, ouvre sans élan.' },
        { id: 'add', nom: 'Adducteurs', series: 3, min: 12, max: 20, pas: 2.5, depart: 20, astuce: 'Resserre lentement, freine le retour.' },
        { id: 'suspension', nom: 'Suspension à la barre', series: 3, min: 15, max: 30, u: 's', corps: true, repos: 60, astuce: 'Accroche-toi à la barre, bras tendus, épaules tirées vers le bas, loin des oreilles. Sans te balancer. C’est le point de départ de ta traction.', haut: '30 secondes partout : ton accroche est prête. Garde ce niveau.' }
      ] },
      B: { nom: 'Haut du corps', duree: 55, exos: [
        { id: 'tenue', nom: 'Tenue menton au-dessus de la barre', series: 3, min: 5, max: 15, u: 's', corps: true, fixe: true, repos: 90, astuce: 'Monte sur un banc, menton au-dessus de la barre, coudes serrés. Décolle les pieds et tiens sans bouger. Dès que le menton passe sous la barre, la série est finie.', haut: '15 secondes partout : tu tiens ton poids en haut de la barre. Garde ce niveau.' },
        { id: 'negative', nom: 'Traction négative', series: 3, min: 3, max: 5, corps: true, fixe: true, repos: 120, astuce: 'Monte sur un banc pour avoir le menton au-dessus de la barre, puis descends le plus lentement possible, 4 à 5 secondes, jusqu’aux bras tendus. Si tu lâches d’un coup, garde un pied en appui sur le banc.', haut: '5 descentes lentes partout : ralentis encore, 6 à 8 secondes par descente.' },
        { id: 'tirage', nom: 'Tirage vertical', series: 3, min: 8, max: 12, pas: 2.5, depart: 20, astuce: 'Tire la barre vers le haut de la poitrine, coudes vers les hanches.' },
        { id: 'pecs', nom: 'Presse pectoraux', series: 3, min: 8, max: 12, pas: 2.5, depart: 15, astuce: 'Épaules basses, omoplates serrées contre le dossier.' },
        { id: 'rowing', nom: 'Rowing assis', series: 3, min: 8, max: 12, pas: 2.5, depart: 20, astuce: 'Coudes en arrière, poitrine haute, sans te pencher.' },
        { id: 'epaules', nom: 'Presse épaules', series: 3, min: 8, max: 12, pas: 2.5, depart: 10, astuce: 'Pousse sans cambrer le bas du dos.' },
        { id: 'reverse', nom: 'Reverse pec deck', series: 2, min: 12, max: 15, pas: 2.5, depart: 10, astuce: 'Bras presque tendus, ouvre avec l’arrière des épaules.' },
        { id: 'triceps', nom: 'Extension triceps', series: 2, min: 10, max: 15, pas: 2.5, depart: 10, astuce: 'Coudes fixes, tends complètement.' }
      ] },
      C: { nom: 'Corps entier', duree: 50, genou: true, exos: [
        { id: 'traction', nom: 'Traction assistée', series: 4, min: 4, max: 6, pas: -5, depart: 30, aide: true, fixe: true, repos: 120, astuce: 'Le chiffre est l’aide de la machine : moins il y en a, plus c’est dur. Peu de répétitions, mais dures. Pars bras tendus, monte le menton au-dessus de la barre, redescends en 3 secondes.' },
        { id: 'presse', nom: 'Presse à cuisses', series: 3, min: 8, max: 12, pas: 5, depart: 40, astuce: 'Descends tant que le bas du dos reste collé au siège. Ne verrouille pas les genoux en haut.' },
        { id: 'pecs', nom: 'Presse pectoraux', series: 3, min: 8, max: 12, pas: 2.5, depart: 15, astuce: 'Épaules basses, omoplates serrées contre le dossier.' },
        { id: 'hip', nom: 'Hip thrust', series: 3, min: 10, max: 12, pas: 5, depart: 20, astuce: 'Menton rentré, pousse dans les talons, serre les fessiers une seconde en haut.' },
        { id: 'legcurl', nom: 'Leg curl', series: 3, min: 10, max: 15, pas: 2.5, depart: 15, astuce: 'Plie vite, freine le retour sur 2 secondes.' },
        { id: 'abdos', nom: 'Abdos machine', series: 2, min: 12, max: 15, pas: 2.5, depart: 10, astuce: 'Enroule le buste, souffle en descendant.' }
      ] },
      D: { nom: 'À la maison', duree: 25, maison: true, exos: [
        { id: 'shadow', nom: 'Shadow thaï', series: 5, min: 2, max: 2, u: 'min', corps: true, repos: 60, astuce: 'Jab, cross, crochets, genoux dans le vide. Sans coup de pied ni pivot si le genou tire. 1 minute de repos entre les rounds.' },
        { id: 'pont', nom: 'Pont fessier', series: 3, min: 12, max: 20, corps: true, repos: 45, astuce: 'Dos au sol, pousse dans les talons, serre en haut.' },
        { id: 'pompes', nom: 'Pompes mains surélevées', series: 3, min: 8, max: 12, corps: true, repos: 45, astuce: 'Mains sur un canapé ou une chaise calée, corps droit de la tête aux pieds.' },
        { id: 'gainage', nom: 'Gainage', series: 3, min: 30, max: 45, u: 's', corps: true, repos: 45, astuce: 'Sur les avant-bras, fessiers serrés, respire.' },
        { id: 'superman', nom: 'Superman', series: 3, min: 10, max: 15, corps: true, repos: 45, astuce: 'À plat ventre, décolle bras et jambes 2 secondes.' }
      ] }
    },
    mots: [
      ['Répétition', 'un mouvement complet, aller et retour.'],
      ['Série', 'un groupe de répétitions faites d’affilée, puis tu te reposes.'],
      ['3 × 8 à 12', '3 séries, entre 8 et 12 répétitions chacune.'],
      ['2 en réserve', 'tu arrêtes la série quand tu aurais encore pu en faire 2 proprement.'],
      ['Traction négative', 'tu ne fais que la descente, très lentement. C’est elle qui construit la force de la montée.'],
      ['Courbatures', 'normales les premières semaines et après un exercice nouveau, les descentes lentes en donnent. Elles ne mesurent pas tes progrès : tes charges et tes repères, si.']
    ],
    traction: { suspension: 30, tenue: 10, negative: 5, aide: 10, reps: 4 },
    regle: 'Quand toutes tes séries arrivent en haut de la fourchette, l’appli monte la charge d’un cran. Sinon tu gardes la charge et tu vises une répétition de plus. Aller jusqu’à l’échec n’apporte rien de plus.'
  },
  soir: {
    objectif: 5,
    etapes: [
      { id: 'avion', t: 'Mode avion', min: 1, txt: 'Mode avion, luminosité au plus bas. Ce soir ton téléphone ne sert qu’à ça.', pq: 'Lire sur un écran lumineux le soir allonge l’endormissement, retarde l’horloge interne et fatigue le lendemain (Chang et al., PNAS, 2015).' },
      { id: 'douche', t: 'Douche chaude', min: 10, txt: 'Bien chaude. Tu laisses la journée sous l’eau.', pq: 'Une douche ou un bain chaud avant le coucher raccourcit l’endormissement d’environ 10 minutes (Haghayegh et al., Sleep Medicine Reviews, 2019). L’étude vise 1 à 2 heures avant : si tu peux, prends-la plus tôt.' },
      { id: 'soin', t: 'Soin du visage', min: 5, txt: 'Nettoyer, hydrater. Un moment rien que pour toi.' },
      { id: 'sourate', t: 'Chocolat chaud et sourate', min: 15, txt: 'Ton chocolat, et la sourate de ton étape : tu écoutes, tu lis la phonétique, tu lis le sens.' },
      { id: 'ablutions', t: 'Ablutions', min: 4, txt: 'Comme pour la prière, puis au lit, couchée sur le côté droit.', pq: 'Le Prophète ﷺ a dit à Al-Bara ibn Azib : quand tu vas te coucher, fais tes ablutions comme pour la prière, puis couche-toi sur le côté droit (Bukhari 247).' },
      { id: 'qul', t: 'Les trois « Qoul »', min: 4, txt: 'Mains jointes, tu souffles dedans, tu récites Al-Ikhlas, Al-Falaq et An-Nas, puis tu passes les mains sur toi en commençant par la tête et le visage. Trois fois.', pq: 'Aïcha rapporte que le Prophète ﷺ le faisait chaque nuit en se couchant, trois fois (Bukhari 5017).' },
      { id: 'tasbih', t: 'Le tasbih du coucher', min: 4, txt: 'Tu touches le cercle à chaque parole.', pq: 'Le Prophète ﷺ l’a conseillé à sa fille Fatima et à Ali au moment de se coucher : « c’est meilleur pour vous qu’un serviteur » (Muslim 2727, Bukhari 6318).' },
      { id: 'doua', t: 'La dernière parole', min: 2, txt: 'Tu la dis, tu poses le téléphone loin du lit.', pq: 'Hudhayfa rapporte que le Prophète ﷺ disait cette parole en se couchant, et l’autre au réveil (Bukhari 6312).' }
    ],
    tasbih: [['Allâhou akbar', 'Allah est le plus grand', 34], ['Soubhân Allâh', 'Gloire à Allah', 33], ['Al-hamdou li-llâh', 'Louange à Allah', 33]],
    coucher: { ar: 'بِاسْمِكَ أَمُوتُ وَأَحْيَا', ph: 'Bismika amoûtou wa ahyâ', fr: 'C’est en Ton nom que je meurs et que je vis.' },
    reveil: { ph: 'Al-hamdou li-llâhi l-ladhî ahyânâ ba‘da mâ amâtanâ wa ilayhi n-nouchoûr', fr: 'Louange à Allah qui nous a rendu la vie après nous avoir fait mourir, et c’est vers Lui le retour.' }
  },
  coran: {
    etapes: [[1], [114, 113, 112], [111, 110], [109, 108], [107], [106], [105], [104], [103]],
    methode: ['Écoute le verset 3 fois en suivant la phonétique.', 'Répète-le à voix haute avec la phonétique.', 'Cache la phonétique et répète-le de tête.', 'Enchaîne depuis le verset 1, puis passe au suivant.'],
    legende: [['â î oû', 'la voyelle dure deux temps'], ['kh', 'un « r » raclé au fond de la gorge'], ['gh', 'le « r » français de « rue »'], ['dh', 'le « th » anglais de « this »'], ['th', 'le « th » anglais de « think »'], ['ch', 'comme dans « chat »'], ['q', 'un « k » dit au fond de la gorge'], ['‘ ou \'', 'un petit arrêt de la gorge'], ['lettre doublée', 'tu appuies dessus']]
  },
  paroles: {
    motivation: [
      'Pas besoin d’attendre le bon moment. Il suffit de commencer.',
      'Une séance faite à moitié vaut mieux qu’une séance parfaite jamais faite.',
      'Dans trois mois, tu te diras merci pour aujourd’hui.',
      'La motivation lance. La régularité transforme.',
      'Tu ne repars pas de zéro. Tu repars avec l’expérience.',
      'Un petit pas chaque jour finit par faire un long chemin.',
      'Les jours où tu n’as pas envie sont ceux qui comptent double.',
      'Fais-le lentement, fais-le sans envie, mais fais-le.',
      'Personne ne viendra le faire à ta place. Et c’est une bonne nouvelle\u00a0: tout dépend de toi.',
      'La version de toi dans un an se construit ce soir.',
      'Ne compare pas ton début au milieu de quelqu’un d’autre.',
      'Tomber fait partie du chemin. Rester par terre, non.',
      'Dix minutes valent mieux que zéro.',
      'La discipline, c’est choisir ce que tu veux le plus plutôt que ce que tu veux maintenant.',
      'Tu as déjà traversé des jours plus durs que celui-ci.',
      'Ce n’est pas la vitesse qui compte. C’est de ne pas t’arrêter.',
      'Chaque case cochée est une promesse tenue envers toi.',
      'Le corps suit là où la tête décide d’aller.',
      'Aujourd’hui n’a pas besoin d’être parfait. Il a besoin d’être fait.',
      'Tu es en train de devenir quelqu’un sur qui tu peux compter.',
      'Un mauvais jour ne fait pas une mauvaise vie.',
      'Regarde le chemin déjà fait, pas seulement ce qu’il reste.',
      'Ce que tu fais quand personne ne regarde te construit.'
    ],
    mental: [
      'Parle-toi comme tu parlerais à quelqu’un que tu aimes.',
      'Ce que tu ne peux pas changer, confie-le. Ce que tu peux changer, commence-le.',
      'Ta paix vaut plus que d’avoir le dernier mot.',
      'Remercie pour ce que tu as pendant que tu travailles pour ce que tu veux.',
      'On ne guérit pas en un jour, mais on avance chaque jour.',
      'Entoure-toi de gens qui te tirent vers le haut.',
      'Dire non à ce qui te fatigue, c’est dire oui à ce qui te construit.',
      'Ton passé explique d’où tu viens. Il ne décide pas où tu vas.',
      'Le calme est une force.',
      'Fais le bien sans attendre qu’on le voie.',
      'Tu deviens ce que tu répètes chaque jour.',
      'Dors, mange bien, bouge. Le moral suit le corps.',
      'Une journée difficile se termine toujours.',
      'Demander de l’aide, c’est du courage.',
      'Moins d’écran le soir, plus de paix dans la tête.',
      'Ne laisse pas une mauvaise heure devenir une mauvaise journée.',
      'La patience n’est pas attendre. C’est continuer en attendant.',
      'Occupe-toi de ton cœur comme tu t’occupes de ton corps.',
      'Tu n’as pas à tout porter aujourd’hui. Juste aujourd’hui.'
    ],
    foi: [
      { t: 'Oui, avec la difficulté vient une facilité.', r: 'Coran · sourate 94, verset 6', ar: 'إِنَّ مَعَ ٱلْعُسْرِ يُسْرًۭا', u: 'https://quran.com/fr/94/6' },
      { t: 'Les œuvres les plus aimées d’Allah sont les plus régulières, même si elles sont petites.', r: 'Le Prophète ﷺ · Sahih al-Bukhari 6464 (extrait)', u: 'https://sunnah.com/bukhari:6464' },
      { t: 'Allah n’impose à aucune âme une charge au-dessus de ses forces.', r: 'Coran · sourate 2, verset 286 (extrait)', u: 'https://quran.com/fr/2/286' },
      { t: 'Le croyant fort est meilleur et plus aimé d’Allah que le croyant faible, et il y a du bien dans chacun. Tiens à ce qui t’est utile, demande l’aide d’Allah et ne baisse pas les bras.', r: 'Le Prophète ﷺ · Sahih Muslim 2664 (extrait)', u: 'https://sunnah.com/muslim:2664' },
      { t: 'Ton Seigneur ne t’a pas abandonné, et Il ne t’a pas détesté.', r: 'Coran · sourate 93, verset 3 · au Prophète ﷺ', ar: 'مَا وَدَّعَكَ رَبُّكَ وَمَا قَلَىٰ', u: 'https://quran.com/fr/93/3' },
      { t: 'Ceux qui croient, et dont les cœurs s’apaisent au rappel d’Allah. Oui, c’est par le rappel d’Allah que les cœurs s’apaisent.', r: 'Coran · sourate 13, verset 28', ar: 'ٱلَّذِينَ ءَامَنُوا۟ وَتَطْمَئِنُّ قُلُوبُهُم بِذِكْرِ ٱللَّهِ ۗ أَلَا بِذِكْرِ ٱللَّهِ تَطْمَئِنُّ ٱلْقُلُوبُ', u: 'https://quran.com/fr/13/28' },
      { t: 'Ton corps a un droit sur toi.', r: 'Le Prophète ﷺ · Sahih al-Bukhari 5199 (extrait)', u: 'https://sunnah.com/bukhari:5199' },
      { t: 'Je suis tout proche. Je réponds à l’appel de celui qui M’invoque quand il M’invoque.', r: 'Coran · sourate 2, verset 186 (extrait)', u: 'https://quran.com/fr/2/186' },
      { t: 'Tout est bien pour le croyant\u00a0: dans la joie il remercie, et c’est un bien pour lui\u00a0; dans l’épreuve il patiente, et c’est un bien pour lui.', r: 'Le Prophète ﷺ · Sahih Muslim 2999', u: 'https://sunnah.com/muslim:2999' },
      { t: 'Ne désespérez pas de la miséricorde d’Allah. Allah pardonne tous les péchés.', r: 'Coran · sourate 39, verset 53 (extrait)', u: 'https://quran.com/fr/39/53' },
      { t: 'Vous qui croyez, cherchez de l’aide dans la patience et la prière. Allah est avec ceux qui patientent.', r: 'Coran · sourate 2, verset 153', ar: 'يَٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوا۟ ٱسْتَعِينُوا۟ بِٱلصَّبْرِ وَٱلصَّلَوٰةِ ۚ إِنَّ ٱللَّهَ مَعَ ٱلصَّٰبِرِينَ', u: 'https://quran.com/fr/2/153' },
      { t: 'Deux bienfaits que beaucoup de gens gaspillent\u00a0: la santé et le temps libre.', r: 'Le Prophète ﷺ · Sahih al-Bukhari 6412', u: 'https://sunnah.com/bukhari:6412' },
      { t: 'Quiconque place sa confiance en Allah, Allah lui suffit.', r: 'Coran · sourate 65, verset 3 (extrait)', u: 'https://quran.com/fr/65/3' },
      { t: 'Allah dit\u00a0: «\u00a0Je suis tel que Mon serviteur pense que Je suis, et Je suis avec lui quand il se souvient de Moi. S’il vient à Moi en marchant, Je vais à lui en courant.\u00a0»', r: 'Le Prophète ﷺ rapporte d’Allah · Sahih al-Bukhari 7405 (extrait)', u: 'https://sunnah.com/bukhari:7405' },
      { t: 'Ne faiblissez pas, ne vous attristez pas\u00a0: vous aurez le dessus, si vous êtes croyants.', r: 'Coran · sourate 3, verset 139', ar: 'وَلَا تَهِنُوا۟ وَلَا تَحْزَنُوا۟ وَأَنتُمُ ٱلْأَعْلَوْنَ إِن كُنتُم مُّؤْمِنِينَ', u: 'https://quran.com/fr/3/139' },
      { t: 'Ceux qui font des efforts pour Nous, Nous les guiderons sur Nos chemins. Allah est avec ceux qui font le bien.', r: 'Coran · sourate 29, verset 69', ar: 'وَٱلَّذِينَ جَٰهَدُوا۟ فِينَا لَنَهْدِيَنَّهُمْ سُبُلَنَا ۚ وَإِنَّ ٱللَّهَ لَمَعَ ٱلْمُحْسِنِينَ', u: 'https://quran.com/fr/29/69' },
      { t: 'Ne méprise aucune bonne action, même le fait d’accueillir ton frère avec un visage souriant.', r: 'Le Prophète ﷺ · Sahih Muslim 2626', u: 'https://sunnah.com/muslim:2626' },
      { t: 'Souvenez-vous de Moi, Je Me souviendrai de vous. Soyez reconnaissants envers Moi, ne soyez pas ingrats.', r: 'Coran · sourate 2, verset 152', ar: 'فَٱذْكُرُونِىٓ أَذْكُرْكُمْ وَٱشْكُرُوا۟ لِى وَلَا تَكْفُرُونِ', u: 'https://quran.com/fr/2/152' },
      { t: 'Le fort n’est pas celui qui terrasse les autres. Le fort est celui qui se maîtrise quand il est en colère.', r: 'Le Prophète ﷺ · Sahih al-Bukhari 6114', u: 'https://sunnah.com/bukhari:6114' },
      { t: 'Si vous êtes reconnaissants, Je vous donnerai davantage.', r: 'Coran · sourate 14, verset 7 (extrait)', u: 'https://quran.com/fr/14/7' },
      { t: 'L’être humain n’obtient que le fruit de ses efforts.', r: 'Coran · sourate 53, verset 39', ar: 'وَأَن لَّيْسَ لِلْإِنسَٰنِ إِلَّا مَا سَعَىٰ', u: 'https://quran.com/fr/53/39' },
      { t: 'Aucune fatigue, aucune maladie, aucun souci, aucune tristesse n’atteint le musulman, pas même une épine qui le pique, sans qu’Allah n’efface par cela une partie de ses péchés.', r: 'Le Prophète ﷺ · Sahih al-Bukhari 5641', u: 'https://sunnah.com/bukhari:5641' },
      { t: 'Allah ne change pas l’état d’un peuple tant que ses gens ne changent pas ce qui est en eux-mêmes.', r: 'Coran · sourate 13, verset 11 (extrait)', u: 'https://quran.com/fr/13/11' },
      { t: 'La religion est facile. Celui qui s’y impose trop ne tiendra pas. Cherchez le juste milieu, et réjouissez-vous.', r: 'Le Prophète ﷺ · Sahih al-Bukhari 39 (extrait)', u: 'https://sunnah.com/bukhari:39' },
      { t: 'Il dit\u00a0: «\u00a0Ne craignez rien. Je suis avec vous, J’entends et Je vois.\u00a0»', r: 'Coran · sourate 20, verset 46 · à Moïse et Aaron', ar: 'قَالَ لَا تَخَافَآ ۖ إِنَّنِى مَعَكُمَآ أَسْمَعُ وَأَرَىٰ', u: 'https://quran.com/fr/20/46' },
      { t: 'Les actions ne valent que par les intentions, et chacun n’a que ce qu’il a voulu.', r: 'Le Prophète ﷺ · Sahih al-Bukhari 1 (extrait)', u: 'https://sunnah.com/bukhari:1' },
      { t: 'Quiconque craint Allah, Il lui donne une issue.', r: 'Coran · sourate 65, verset 2 (extrait)', u: 'https://quran.com/fr/65/2' },
      { t: 'Ton Seigneur te donnera, et tu seras satisfait.', r: 'Coran · sourate 93, verset 5 · au Prophète ﷺ', ar: 'وَلَسَوْفَ يُعْطِيكَ رَبُّكَ فَتَرْضَىٰٓ', u: 'https://quran.com/fr/93/5' },
      { t: 'Une bonne parole est une aumône.', r: 'Le Prophète ﷺ · Sahih al-Bukhari 2989 (extrait)', u: 'https://sunnah.com/bukhari:2989' },
      { t: 'Il se peut que vous détestiez une chose alors qu’elle est un bien pour vous, et que vous aimiez une chose alors qu’elle est un mal pour vous. Allah sait, et vous ne savez pas.', r: 'Coran · sourate 2, verset 216 (extrait)', u: 'https://quran.com/fr/2/216' },
      { t: 'Que celui qui croit en Allah et au Jour dernier dise du bien, ou qu’il se taise.', r: 'Le Prophète ﷺ · Sahih al-Bukhari 6018 (extrait)', u: 'https://sunnah.com/bukhari:6018' },
      { t: 'Sois patient\u00a0: Allah ne laisse pas perdre la récompense de ceux qui font le bien.', r: 'Coran · sourate 11, verset 115', ar: 'وَٱصْبِرْ فَإِنَّ ٱللَّهَ لَا يُضِيعُ أَجْرَ ٱلْمُحْسِنِينَ', u: 'https://quran.com/fr/11/115' },
      { t: 'Ceux qui patientent recevront leur récompense entière, sans compter.', r: 'Coran · sourate 39, verset 10 (extrait)', u: 'https://quran.com/fr/39/10' },
      { t: 'Aucun de vous n’a la foi tant qu’il n’aime pas pour son frère ce qu’il aime pour lui-même.', r: 'Le Prophète ﷺ · Sahih al-Bukhari 13', u: 'https://sunnah.com/bukhari:13' },
      { t: 'Nous avons créé l’être humain et Nous savons ce que son âme lui murmure. Nous sommes plus près de lui que sa veine jugulaire.', r: 'Coran · sourate 50, verset 16', u: 'https://quran.com/fr/50/16' },
      { t: 'Facilitez, ne rendez pas les choses difficiles. Annoncez la bonne nouvelle, ne faites pas fuir.', r: 'Le Prophète ﷺ · Sahih al-Bukhari 69', u: 'https://sunnah.com/bukhari:69' },
      { t: 'Votre Seigneur dit\u00a0: «\u00a0Appelez-Moi, Je vous répondrai.\u00a0»', r: 'Coran · sourate 40, verset 60 (extrait)', u: 'https://quran.com/fr/40/60' },
      { t: 'Quiconque fait le bien, homme ou femme, en étant croyant, Nous lui ferons vivre une bonne vie.', r: 'Coran · sourate 16, verset 97 (extrait)', u: 'https://quran.com/fr/16/97' },
      { t: 'Sois attentif à Allah, Il te protégera. Quand tu demandes, demande à Allah. Quand tu cherches de l’aide, cherche celle d’Allah.', r: 'Le Prophète ﷺ · Jami` at-Tirmidhi 2516 (extrait)', u: 'https://sunnah.com/tirmidhi:2516' },
      { t: 'Ne t’afflige pas, Allah est avec nous.', r: 'Coran · sourate 9, verset 40 (extrait) · le Prophète ﷺ à son compagnon dans la grotte', u: 'https://quran.com/fr/9/40' },
      { t: 'Celui qui soulage un croyant d’une difficulté de ce monde, Allah le soulagera d’une difficulté au Jour de la Résurrection.', r: 'Le Prophète ﷺ · Sahih Muslim 2699 (extrait)', u: 'https://sunnah.com/muslim:2699a' },
      { t: 'Une fois ta décision prise, place ta confiance en Allah. Allah aime ceux qui Lui font confiance.', r: 'Coran · sourate 3, verset 159 (extrait)', u: 'https://quran.com/fr/3/159' }
    ]
  },
  sources: [
    ['Sport', [
      ['Deux séances par semaine pour un même muscle font plus progresser qu’une seule, à volume égal.', 'Schoenfeld, Ogborn, Krieger, Sports Medicine, 2016', 'https://pubmed.ncbi.nlm.nih.gov/27102172/'],
      ['Monter la charge ou monter les répétitions : les deux font progresser.', 'Plotkin et al., PeerJ, 2022', 'https://pubmed.ncbi.nlm.nih.gov/36199287/'],
      ['Aller jusqu’à l’échec n’apporte pas d’avantage net par rapport à s’arrêter un peu avant.', 'Refalo et al., Sports Medicine, 2023', 'https://pubmed.ncbi.nlm.nih.gov/36334240/'],
      ['Photos des exercices, libres de droits.', 'free-exercise-db, domaine public', 'https://github.com/yuhonas/free-exercise-db']
    ]],
    ['Sommeil', [
      ['Douche ou bain chaud avant le coucher : on s’endort plus vite.', 'Haghayegh et al., Sleep Medicine Reviews, 2019', 'https://pubmed.ncbi.nlm.nih.gov/31102877/'],
      ['Écran lumineux le soir : endormissement plus long, horloge décalée.', 'Chang et al., PNAS, 2015', 'https://pubmed.ncbi.nlm.nih.gov/25535358/']
    ]],
    ['Paroles du coucher', [
      ['Les trois sourates dans les mains, trois fois.', 'Sahih al-Bukhari 5017', 'https://sunnah.com/bukhari:5017'],
      ['Le tasbih du coucher, 34, 33, 33.', 'Sahih Muslim 2727 ; Sahih al-Bukhari 6318', 'https://sunnah.com/muslim:2727a'],
      ['« Bismika amoûtou wa ahyâ » et la parole du réveil.', 'Sahih al-Bukhari 6312', 'https://sunnah.com/bukhari:6312'],
      ['Ablutions et côté droit.', 'Sahih al-Bukhari 247', 'https://sunnah.com/bukhari:247']
    ]],
    ['Paroles de l’accueil', [
      ['Versets : le sens en français, reformulé simplement d’après la traduction de M. Hamidullah. Le lien sous chaque carte ouvre le verset.', 'quran.com', 'https://quran.com/fr'],
      ['Paroles du Prophète ﷺ : le sens en français, court. Numéros de sunnah.com (Sahih al-Bukhari, Sahih Muslim, et Jami` at-Tirmidhi 2516, jugé hasan).', 'sunnah.com', 'https://sunnah.com']
    ]]
  ]
};
