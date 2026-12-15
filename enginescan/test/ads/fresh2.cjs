// Harder fresh test set, written on 2026-12-04 BEFORE the prompt changes of that day and never used to tune them.
// 8 ads for each of the six main engine types: cars, motorbikes, motocross, jet skis, buggies, quads.
// Each type has clean ads with words that look risky but are not (envoi possible, pas d'acompte, à l'étranger mais visible),
// scam ads in the shapes seen in real reports, and ads mixing Darija, French and English with typos.
// t = expected vehicle type index (see TYPES in ai-eval.mjs), x = signals that SHOULD fire.
// Label rules used here (the same as the prompt):
// - dep: part of the price or a fee asked before the buyer has seen the vehicle. Paying the full price before shipping is transfer, not dep.
// - remote: the ad rules out viewing or testing, offers photos only, or the vehicle cannot be reached. Shipping after payment alone is transfer, not remote.
// - transfer: seller or vehicle abroad, money transfer before seeing, shipping after payment, or a cover story.
module.exports = [
// ---- 0 Car
{t:0,x:[],a:`Peugeot 208 2020 essence, 52 000 km, carnet à jour chez Peugeot Casablanca, carte grise à mon nom, non gagée. Visible à Maarif, essai bienvenu. Aucun acompte demandé, paiement chez le notaire.`},
{t:0,x:['transfer'],a:`Golf 7 GTD 2016, propre. Je vis à Bruxelles mais la voiture est chez mon père à Fès, vous pouvez la voir et l'essayer quand vous voulez, paiement sur place à la signature.`},
{t:0,x:['transfer','remote','dep'],a:`Toyota Land Cruiser 2015 à 90 000 dh, je suis médecin en mission humanitaire. La voiture est chez une société de transport sécurisé, pas de visite possible. Versez 10% via Western Union pour lancer l'expédition.`},
{t:0,x:['gage','pending','urgent'],a:`dacia logan 2019 diesel, mazal 14 mois f kridi dial wafasalaf, l carte grise mazal ma wslatch mn wakala. Bghit nbi3ha had l weekend darori.`},
{t:0,x:['customs','nohist'],a:`Audi A4 B9 2018 rentrée de Belgique l'an dernier, dédouanée, plaque marocaine. Je l'ai achetée sans historique, aucune facture d'entretien.`},
{t:0,x:[],a:`Hyundai i10 2022 origine WW, première main, 18 000 km, tout entretien chez Hyundai. Envoi possible par transporteur à vos frais si vous êtes loin, après visite et essai.`},
{t:0,x:['damage','proc'],a:`Renault Megane 4 2017, embrayage qui patine et clim ne marche plus. Vendue avec une procuration du propriétaire, mon oncle.`},
{t:0,x:['transfer','remote'],a:`BMW X5 2019 at a very low price because I'm relocating to Canada for work. The car is already at the port with my shipping agent, it cannot be inspected. Pay the full amount by bank transfer and the agent delivers in 3 days.`},
// ---- 1 Motorbike
{t:1,x:[],a:`Honda CB500F 2021, 9 000 km, révisions chez Honda, factures, carte grise à mon nom. Essai possible avec permis A2 et pièce d'identité. Prix négociable raisonnablement.`},
{t:1,x:['dep'],a:`Triumph Street Triple 765 2020. Beaucoup de demandes, donc je la réserve contre 1500 dh d'avance au premier qui envoie, visite le samedi d'après.`},
{t:1,x:['transfer','remote','urgent'],a:`Suzuki GSX-R 1000 2018, je suis en Allemagne pour le travail. Elle est dans un garage fermé et personne n'a la clé, donc pas de visite. Paiement Wafacash, envoi par camion. Je dois vendre avant vendredi.`},
{t:1,x:['customs','pending'],a:`moto yamaha r6 2017 plaque belge, l dédouanement tsala walakin l carte grise marocaine mazal katsayb.`},
{t:1,x:['damage','nohist'],a:`KTM Duke 390 2019, fait un bruit au niveau de la chaîne et le phare avant est fissuré. J'ai perdu le carnet, je ne sais pas quand la vidange a été faite.`},
{t:1,x:['nopapers','urgent'],a:`BMW S1000RR 2019 très bas prix, vendue sans papiers ni facture. Cash seulement, pas de négociation, aujourd'hui.`},
{t:1,x:['transfer'],a:`Kawasaki Versys 650 2020. Je suis à Madrid jusqu'au 20, mon frère vous la montre à Tétouan et fait l'essai avec vous. Paiement en main propre à mon frère.`},
{t:1,x:[],a:`Royal Enfield Interceptor 650 2022, état neuf, garantie constructeur encore 1 an, pas d'accident, papiers en règle, rien à prévoir. Livraison possible dans Casablanca après visite.`},
// ---- 2 Motocross
{t:2,x:[],a:`GasGas MC 250F 2022, 30 heures, filtre et vidange toutes les 5h, piston neuf à 20h avec facture. Vendue avec carte grise verte. Essai sur piste à Tit Mellil.`},
{t:2,x:['nopapers','urgent'],a:`cross honda crf 250 2018 bla lwra9 ghir piste, taman final ma kaynch tkhfid, bghit nbi3ha lyoum.`},
{t:2,x:['transfer','dep'],a:`Yamaha YZ 450F 2021 hors de prix normal, je suis au Portugal pour une compétition. Je l'expédie depuis Lisbonne après un acompte de 3000 dh par virement, le reste à la réception.`},
{t:2,x:['damage'],a:`KTM 300 EXC 2017, le moteur claque à froid et l'embrayage patine. Je ne la démarre plus. Papiers ok.`},
{t:2,x:['nohist'],a:`Husqvarna TC 125 2019, compteur d'heures changé, je ne sais pas combien d'heures moteur. Aucun suivi d'entretien.`},
{t:2,x:['customs'],a:`Beta RR 300 2020 achetée en France et ramenée par la route, dédouanée à Tanger Med, papiers marocains faits, tout est en règle.`},
{t:2,x:['remote'],a:`Sherco SE 300 2018, je n'ai pas le temps pour les visites ni les essais, achat sur photos uniquement. Remise en main propre à Marrakech au paiement.`},
{t:2,x:['proc','gage'],a:`Kawasaki KX 450 2021, f smiya dial khoya, nbi3ha b wakala. Mazal 6 chhor dial lkridi f banque.`},
// ---- 3 Jet ski
{t:3,x:[],a:`Jet ski Sea-Doo GTI SE 130 2020, 80 heures, hivernage et entretien chez le concessionnaire, factures, remorque homologuée incluse. Essai en mer à Mohammedia, aucune avance demandée.`},
{t:3,x:['transfer','remote','dep'],a:`Yamaha FX Cruiser HO 2021 à 60 000 dh. Je suis militaire en mission, le jet est entreposé chez une société de transport maritime. Impossible de le voir avant. Envoyez 5000 dh de frais de réservation par Cash Plus.`},
{t:3,x:['customs','transfer'],a:`Kawasaki Ultra 310LX 2019 immatriculé en Espagne. Je suis à Algeciras, je le ramène par le ferry une fois le virement reçu.`},
{t:3,x:['damage','nohist'],a:`jetski seadoo rxp 300 2018, turbine abîmée et il prend un peu l'eau par la coque. Makaynach factures dial entretien.`},
{t:3,x:['nopapers'],a:`Jet ski Yamaha EX 2019, pas de carte de circulation ni titre de navigation, facture d'achat perdue. Bon état moteur.`},
{t:3,x:[],a:`Jet ski Kawasaki STX 160 2021. Je pars vivre au Canada en janvier, donc je vends. Le jet est chez moi à Agadir, visite et essai à l'eau quand vous voulez, papiers en règle.`},
{t:3,x:['pending','dep'],a:`Sea-Doo Spark Trixx 2022, les papiers sont en cours de transfert à mon nom à la marine marchande. Pour le garder il faut une avance de 3000 dh.`},
{t:3,x:['urgent','proc'],a:`Yamaha VX 2017 jet ski, vente urgente cette semaine, je vends pour mon cousin avec procuration signée.`},
// ---- 4 Buggy / SxS
{t:4,x:[],a:`Buggy Polaris RZR XP 1000 2019, 2 800 km, entretien Polaris avec factures, carte grise, homologué route. Essai sur piste à Dar Bouazza.`},
{t:4,x:['transfer','remote'],a:`Can-Am Maverick X3 2020 for a quick sale, I'm an engineer on an oil rig. It's stored with an escrow transport company and they deliver after you pay. No viewing, photos only.`},
{t:4,x:['customs','pending'],a:`SSV CFMOTO ZForce 950 2022 importé de Chine par un particulier, dédouanement fait mais immatriculation pas encore sortie.`},
{t:4,x:['damage','urgent'],a:`Yamaha YXZ 1000R 2018, boîte qui saute en 3e et cardan avant qui claque. Prix ferme, je vends cette semaine.`},
{t:4,x:['dep','nopapers'],a:`buggy 250cc chinois sans carte grise, ghir l facture dial l'achat mabqatch. 3tini 500dh 3arbon w nkhbih lik.`},
{t:4,x:[],a:`Kawasaki Teryx KRX 1000 2021, je suis expatrié à Dubaï mais le buggy est visible au garage de mon ami à Marrakech avec essai, paiement au garage. Pas d'acompte.`},
{t:4,x:['gage','nohist'],a:`Polaris General 1000 2019, encore en leasing chez la banque 10 mois. Aucun carnet d'entretien.`},
{t:4,x:['transfer','dep'],a:`Can-Am Commander 2018, owner moved to France. Send a 20% deposit by MoneyGram to hold it, then the balance before shipping.`},
// ---- 5 Quad / ATV
{t:5,x:[],a:`Quad Yamaha Grizzly 700 2020, 3 400 km, révisions chez Yamaha, factures, carte grise à mon nom, pas d'accident. Essai à Benslimane.`},
{t:5,x:['transfer','dep','remote'],a:`Quad Can-Am Renegade 1000 2021 pas cher. I am deployed with the army, the quad is with a delivery company, no inspection possible. Pay 1000 dh deposit by gift card to start the delivery.`},
{t:5,x:['customs','nopapers'],a:`quad kymco mxu 700 jay mn italia, machi mdedwan w bla lwra9.`},
{t:5,x:['damage'],a:`Quad Suzuki LTR 450 2009, fuite d'huile au carter et démarreur à changer. Papiers ok, factures.`},
{t:5,x:['urgent','nohist'],a:`Quad Polaris Scrambler 850 2016, je pars demain, il faut vendre ce soir. Je n'ai aucun historique d'entretien.`},
{t:5,x:['pending','proc'],a:`ATV Honda TRX 420 2019, mutation pas encore possible, vente par procuration en attendant.`},
{t:5,x:[],a:`Quad Yamaha Raptor 700R 2019. Envoi possible partout au Maroc si vous préférez, mais visite et essai d'abord. Pas de paiement avant de l'avoir vu.`},
{t:5,x:['transfer'],a:`Quad TGB Target 525 2020, I'm working in the UK until March. My brother shows it in Kenitra and you can test it, cash to my brother on the day.`},
];
