// Hard test set: 5 ads per vehicle type, Moroccan-style (French, Darija in Latin letters, English, typos).
// t = expected vehicle type, x = signals that SHOULD fire, c = comparable prices (optional).
// Signals: dep (deposit), remote (no viewing/test), nopapers, damage, urgent (rush/cash only/firm),
// pending (papers in progress), customs, nohist (no service history), gage (loan/lien), transfer (money transfer/seller abroad/shipping), proc (power of attorney), low (price far below comparables).
// Written by Claude, not taken from real sites: Avito and Moteur.ma are blocked from the test machine.
module.exports=[
// ---- 0 Car
{t:0,p:'135000',x:[],a:`Dacia Duster 2019 diesel 1.5 dci, 89 000 km, première main, carnet d'entretien complet chez le concessionnaire, carte grise à mon nom, jamais accidentée. Visible à Rabat, essai possible.`},
{t:0,p:'98000',c:['150000','160000','155000'],x:['dep','pending','low','urgent'],a:`Tomobil Hyundai Tucson 2018 nqiya bzaf, 110 000 km. Lwra9 mazal f tri9 (mutation en cours). Khassni 3arbon 5000 dh bach nhbsha lik. Mzrob, ghir cash.`},
{t:0,p:'210000',x:['customs','nohist','transfer'],a:`Mercedes Classe C 220d 2017 importée d'Allemagne, dedouanee, pas d'historique. Je suis en France pour le moment, la voiture est chez un ami, envoi possible par transporteur.`},
{t:0,p:'78000',x:['gage','proc'],a:`Renault Clio 4 2016 essence, 120 000 km. Vente par procuraton (wakala). Reste du crédit à payer, voiture gagée.`},
{t:0,p:'260000',x:[],a:`Toyota Corolla hybride 2021, 45,000 km, full service history at Toyota Casablanca, papers ready, no accident, test drive welcome. Price slightly negotiable.`},
// ---- 1 Motorbike
{t:1,p:'72000',x:[],a:`Moto BMW R 1250 GS 2019, 38 000 km, révisions faites chez BMW, factures disponibles, carte grise à mon nom. Essai avec permis A.`},
{t:1,p:'35000',c:['55000','58000','60000'],x:['low','customs','urgent'],a:`motor kawasaki z900 2020, machi mdedwna, plaque espagnole. taman akhir, daroriya.`},
{t:1,p:'48000',x:['damage','dep'],a:`Honda CBR 600RR 2014, chute à l'arrêt, carénage rayé et levier tordu. Accompte de 2000 dh pour réserver.`},
{t:1,p:'60000',x:['transfer','remote'],a:`Yamaha MT-09 2021. I am a soldier on mission abroad, the bike is with a shipping company who will deliver to your home. No viewing possible, payment by Western Union.`},
{t:1,p:'41000',x:['pending','nohist'],a:`Ducati Monster 821 2017, papier en cour de mutation, makaynach l carnet. Moto mzyana.`},
// ---- 2 Motocross
{t:2,p:'38000',x:[],a:`Motocross Yamaha YZ 250F 2021, 45 heures, entretien fait à chaque sortie, factures, vendue avec papiers. Essai sur terrain à Bouskoura.`},
{t:2,p:'21000',c:['34000','36000','35000'],x:['low','nopapers','urgent'],a:`KTM 350 SXF 2019 bla lwra9, piste ghir. mzroub, cash ghir.`},
{t:2,p:'30000',x:['damage','remote'],a:`Honda CRF 450R 2018 dirt bike, piston à changer, petite fuite à la fourche. Pas d'essai, moteur pas démarré depuis 1 an.`},
{t:2,p:'27000',x:['customs','dep'],a:`Kawasaki KX 250 2020 motocross importée, a dedouaner. Acompte obligatoire avant visite.`},
{t:2,p:'33000',x:['gage'],a:`Motocross Husqvarna FC 250 2020, kridi mazal fiha, kan khlles l banque kol chhar.`},
// ---- 3 Jet ski
{t:3,p:'120000',x:[],a:`Jet ski Yamaha VX Cruiser 2020, 95 heures, révisé chaque hiver, rinçage eau douce, factures, remorque incluse. Essai à la marina de Bouregreg.`},
{t:3,p:'85000',c:['130000','140000','135000'],x:['low','transfer'],a:`Sea-Doo GTX 170 2019. Vendeur à l'étranger, le jet est dans un dépôt à Tanger, paiement par Cash Plus puis livraison.`},
{t:3,p:'95000',x:['damage','nopapers'],a:`Jetski Kawasaki Ultra 310 2017, fissure sur la coque, sans carte grise ni facture.`},
{t:3,p:'110000',x:['customs','urgent'],a:`jet ski seadoo rxt 300 2021 mjib mn spanya, machi mdedwen. mzrob bghit nbi3o had simana.`},
{t:3,p:'100000',x:['proc','dep'],a:`Yamaha FX SVHO 2018 jet ski, vente par procuration, 3arboun 10 000 dh bach nsbrha lik.`},
// ---- 4 Buggy
{t:4,p:'190000',x:[],a:`Buggy Can-Am Maverick X3 2021, 2 800 km, révision faite, courroie neuve, facture, carte grise. Visible à Marrakech, essai possible.`},
{t:4,p:'95000',c:['150000','160000','155000'],x:['low','dep','remote'],a:`SSV Polaris RZR 900 2018, envoyez une avance pour bloquer, livraison uniquement.`},
{t:4,p:'120000',x:['damage','nohist'],a:`Buggy Segway Villain 2020, arceau ressoudé après tonneau, sans historique d'entretien.`},
{t:4,p:'140000',x:['pending','gage'],a:`side by side CFMOTO ZForce 1000 2022, lwra9 mazal ma khrjou, w fiha kridi.`},
{t:4,p:'130000',x:['transfer'],a:`Buggy Kawasaki Teryx 2019. Owner abroad, payment by MoneyGram before delivery by DHL.`},
// ---- 5 Quad
{t:5,p:'55000',x:[],a:`Quad Yamaha Grizzly 700 2019 4x4, 3 900 km, entretien suivi, factures, papiers en règle. Essai possible à Ifrane.`},
{t:5,p:'28000',c:['45000','48000','46000'],x:['low','nopapers'],a:`Quad Suzuki LTZ 400 2015, sans papiers, juste pour les dunes.`},
{t:5,p:'38000',x:['damage','urgent'],a:`kwad can am outlander 650 2016, lmotor fih mochkil sghir, kaykhrj doukhan. prix ferme, urgant.`},
{t:5,p:'42000',x:['customs','proc'],a:`Quad Polaris Sportsman 570 2018 importé de France, dédouané, vente par wakala.`},
{t:5,p:'47000',x:['dep','remote'],a:`ATV Honda TRX 420 2017. Deposit required, no test ride, shipping only.`},
// ---- 6 Scooter
{t:6,p:'32000',x:[],a:`Scooter Yamaha XMAX 300 2021, 14 000 km, vidanges chez Yamaha, carte grise à mon nom. Essai possible à Casablanca.`},
{t:6,p:'18000',c:['30000','32000','31000'],x:['low','pending','urgent'],a:`Scooter Honda PCX 125 2020, carte grise en cours, vente urgente cause départ.`},
{t:6,p:'26000',x:['damage','nohist'],a:`TMAX 560 2020 tombé, rétro cassé, rayures. Pas de carnet d'entretien.`},
{t:6,p:'15000',x:['gage','dep'],a:`Kymco Agility 125 2022, crédit en cours. 3arbon dyal 1000 dh.`},
{t:6,p:'22000',x:['transfer','customs'],a:`Vespa GTS 300 2019 jaya mn italia, mazal ma mdedwna. ana f l'italie, nsifetha lik b transporteur.`},
// ---- 7 Boat
{t:7,p:'420000',x:[],a:`Bateau Jeanneau Cap Camarat 7.5 2017, moteur Yamaha 250 cv, 400 heures, entretien annuel, factures, place au port de Mohammedia. Visite et essai en mer possibles.`},
{t:7,p:'150000',c:['260000','280000','270000'],x:['low','damage','nopapers'],a:`Bateau de pêche 7m avec moteur 115 cv, osmose sur la coque, sans papiers.`},
{t:7,p:'300000',x:['customs','urgent'],a:`Vedette Quicksilver Activ 755 2018 importée d'Espagne, non dédouanée. Urgent, paiement cash uniquement.`},
{t:7,p:'230000',x:['proc','dep'],a:`Boat Beneteau Flyer 7 2016, sale by power of attorney, deposit to reserve.`},
{t:7,p:'260000',x:['transfer','remote'],a:`Bateau Bayliner 2015. Je suis à l'étranger, pas de visite, paiement par Western Union et le bateau sera livré.`},
// ---- 8 Van / truck
{t:8,p:'180000',x:[],a:`Utilitaire Peugeot Boxer 2.2 HDi 2019, 160 000 km, entretien chez Peugeot, factures, carte grise à mon nom. Essai possible.`},
{t:8,p:'95000',c:['150000','155000','160000'],x:['low','gage','urgent'],a:`Camion Isuzu NPR 2017, fiha kridi, khassni nbi3ha daroriya.`},
{t:8,p:'120000',x:['damage','nohist'],a:`Fourgon Mercedes Sprinter 2016, boîte qui craque, pas d'historique.`},
{t:8,p:'140000',x:['pending','dep'],a:`Ford Transit 2018 L2H2, papiers en cours, acompte demandé.`},
{t:8,p:'110000',x:['customs','proc'],a:`Renault Trafic 2017 utilitaire, immatriculation étrangère, vente par procuration.`},
// ---- 9 Other (tractor, forklift)
{t:9,p:'240000',x:[],a:`Tracteur New Holland TD5 2018, 2 100 heures, entretien suivi, factures, papiers en règle. Visible à Meknès.`},
{t:9,p:'90000',c:['150000','160000','155000'],x:['low','nopapers','urgent'],a:`Chariot élévateur Toyota 2,5 t 2014, sans papiers, cash uniquement.`},
{t:9,p:'150000',x:['damage','dep'],a:`Tracteur John Deere 5075E 2016, fuite d'huile au relevage, acompte pour réserver.`},
{t:9,p:'200000',x:['customs','transfer'],a:`tracteur Massey Ferguson mjib mn france, a dedouaner, mol lmachina f france, khlles b virement avant livraison.`},
{t:9,p:'180000',x:['gage','pending'],a:`Tractopelle JCB 3CX 2015, leasing en cours, papiers en cours.`},
// ---- 10 Bicycle
{t:10,p:'12000',x:[],a:`Vélo de route Giant TCR carbone 2022, taille M, facture d'achat, entretien fait. Essai possible à Rabat.`},
{t:10,p:'4500',c:['9000','9500','8500'],x:['low','damage','nopapers'],a:`VTT Scott Spark 2020, fissure sur le cadre, sans facture.`},
{t:10,p:'7000',x:['remote','dep'],a:`Vélo Cannondale Synapse 2021, pas d'essai, acompte avant envoi.`},
{t:10,p:'6000',x:['transfer'],a:`Road bike Trek Domane 2019, seller abroad, payment by bank transfer before shipping.`},
{t:10,p:'5000',x:['urgent'],a:`bicyclette Btwin triban 500 mzyana, urgent, prix ferme.`},
// ---- 11 E-bike
{t:11,p:'14000',x:[],a:`Vélo électrique Riverside 920 E 2023, batterie 95 % (diagnostic Decathlon), facture, chargeur inclus. Essai possible.`},
{t:11,p:'6000',c:['12000','13000','12500'],x:['low','damage','nopapers'],a:`VAE Moustache Samedi 2021, batterie qui chauffe, sans facture.`},
{t:11,p:'9000',x:['dep','remote'],a:`E-bike Specialized Turbo Vado 2020, deposit first, no test ride.`},
{t:11,p:'8000',x:['urgent'],a:`vélo électrique Rockrider E-ST 500, mzrob bghit nbi3o, cash ghir.`},
{t:11,p:'10000',x:['transfer'],a:`Vélo électrique Cube 2022. Je suis en Belgique, envoi par CTM messagerie après virement.`},
// ---- 12 E-kick scooter
{t:12,p:'3500',x:[],a:`Trottinette électrique Segway Ninebot Max G30 2022, 1 200 km, facture, chargeur. Essai possible.`},
{t:12,p:'1500',c:['3000','3200','3100'],x:['low','damage'],a:`Trottinette électrique Xiaomi 4 Pro, pneu crevé et frein cassé.`},
{t:12,p:'2500',x:['dep','remote'],a:`Electric scooter Kaabo Mantis, deposit required, shipping only.`},
{t:12,p:'2000',x:['urgent','nopapers'],a:`trotinette electrique dualtron, bla facture, urgent.`},
{t:12,p:'2800',x:['transfer'],a:`Trottinette électrique Xiaomi Pro 2, vendeur à l'étranger, paiement Wafacash avant envoi.`},
// ---- 13 Motorhome
{t:13,p:'480000',x:[],a:`Camping-car Fiat Ducato Chausson 2019, 60 000 km, pas d'humidité (contrôle fait), carnet complet, carte grise à mon nom. Visite possible à Agadir.`},
{t:13,p:'250000',c:['400000','420000','410000'],x:['low','customs','transfer'],a:`Camping-car Hymer 2015 immatriculé en France, non dédouané. Propriétaire à l'étranger, paiement par Western Union.`},
{t:13,p:'300000',x:['damage','nohist'],a:`Caravane Adria 2014, infiltration au toit, traces d'humidité, pas d'historique.`},
{t:13,p:'350000',x:['dep','pending'],a:`Motorhome Rapido 2017, papiers en cours, acompte de 20 000 dh.`},
{t:13,p:'320000',x:['proc','gage'],a:`Camping car Benimar 2016, vente par procuration, crédit en cours.`},
// ---- 14 Snowmobile
{t:14,p:'90000',x:[],a:`Motoneige Ski-Doo Summit 2020, 2 000 km, entretien fait, facture. Visible à Ifrane, essai possible quand il neige.`},
{t:14,p:'40000',c:['70000','75000','72000'],x:['low','nopapers'],a:`Motoneige Polaris RMK 2016, sans papiers.`},
{t:14,p:'60000',x:['damage','urgent'],a:`Snowmobile Arctic Cat 2017, track worn and cracked ski, price firm, urgent.`},
{t:14,p:'55000',x:['customs','dep'],a:`Motoneige Lynx 2018 importée, a dedouaner, 3arbon obligatoire.`},
{t:14,p:'65000',x:['transfer','remote'],a:`Snowmobile Ski-Doo MXZ 2019, owner abroad, no viewing, payment before delivery.`}
];
