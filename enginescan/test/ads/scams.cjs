// Scam-style ads for the vehicle types buyers asked about most: jet skis, quads, motocross and buggies.
// Written by Claude from common scam patterns (fake deposit, seller abroad, stolen-vehicle tells, rolled-back hours).
// Never used to tune the prompt: run it as a check only.
// t = expected vehicle type index (see TYPES in ai-eval.mjs), x = signals that SHOULD fire.
module.exports = [
{t:3,x:['transfer','dep'],a:`Jet ski Yamaha GP1800R 2022, 15 heures seulement. Je suis muté en Espagne, le jet est chez un transporteur à Tanger. Envoyez 2000 dh par Wafacash pour bloquer, le reste à la livraison.`},
{t:3,x:['nopapers','urgent'],a:`Seadoo RXT 300 2021 sans papiers, carte perdue, je fais une déclaration après. Prix cassé pour partir aujourd'hui, cash seulement.`},
{t:3,x:['nohist'],a:`Jetski Kawasaki Ultra 310, compteur remis à zéro après changement d'écran, environ 20h je pense. Pas de factures d'entretien.`},
{t:3,x:['customs','pending'],a:`Jet ski sea doo spark 2020 jay mn sbania, mazal ma mdedwen, lwra9 f tari9.`},
{t:5,x:['nopapers','urgent'],a:`Quad Yamaha Raptor 700 2019 bla lwra9, ghir b l'acte. Taman nihai, khassni nbi3o lyoum.`},
{t:5,x:['transfer','remote'],a:`ATV Can-Am Outlander 650, I'm working offshore, can't meet. Payment by bank transfer and my agent ships it to you, no viewing possible.`},
{t:5,x:['gage','proc'],a:`Quad Polaris Sportsman 570, encore sous crédit Wafasalaf, vente par procuration car il est au nom de mon frère.`},
{t:5,x:['damage'],a:`Quad TGB Blade 550, le moteur fume un peu au démarrage et la boîte craque en 2e, sinon roule bien.`},
{t:2,x:['nopapers','damage'],a:`KTM SX 250 2018, vendu sans facture ni papiers, numéro de cadre un peu limé. Fourche qui fuit.`},
{t:2,x:['dep','transfer'],a:`Honda CRF450R 2021, je suis à Lyon pour le moment. Réservation 1500 dh par Cash Plus puis je l'envoie par CTM.`},
{t:2,x:['nohist','urgent'],a:`Yamaha YZ250F 2020, 30 heures (affichées), pas de carnet, pas de factures. Faut que ça parte ce week-end, prix ferme.`},
{t:2,x:[],a:`Husqvarna FC 350 2022, 45 heures, facture d'achat chez le concessionnaire, entretien fait tous les 15h avec factures, carte grise à mon nom. Essai sur terrain possible.`},
{t:4,x:['customs','nopapers'],a:`Buggy Polaris RZR XP 1000 2019 entré d'Europe, plaques espagnoles, sans carte grise marocaine pour le moment.`},
{t:4,x:['transfer','dep'],a:`SSV Can-Am Maverick X3 2021, owner deployed with the army, vehicle at a shipping company. Send a 10% deposit via Western Union to start delivery.`},
{t:4,x:[],a:`Buggy Segway Fugleman 1000 2023, première main, carnet d'entretien à jour, carte grise, visible à Agadir, essai possible.`},
];
