/* =========================================================
   Données du catalogue CEFOGEM
   Reprises du site actuel (www.cefogem.pf), textes corrigés.
   F : [titre, pôle, sous-catégorie, identifiant]
   D : détails par identifiant
       i = introduction, o = objectifs, p = n° de photo (photo_chow.php), d = programme PDF disponible
   ========================================================= */
const SITE="https://www.cefogem.pf/";
const F=[
["Sensibilisation aux atmosphères explosives (ATEX)","travail","Risques spécifiques",36],
["Travail en espaces confinés","travail","Risques spécifiques",37],
["Équipements de protection individuelle","travail","Risques spécifiques",108],
["Risques chimiques – Initial / Continue","travail","Risques spécifiques",124],
["Arrimage","travail","Risques spécifiques",130],
["TH1 – Travaux en hauteur niveau 1 – Initial / Recyclage","travail","Travaux en hauteur",131],
["Établir une ligne de vie","travail","Travaux en hauteur",6],
["Établir une ligne de vie – Recyclage","travail","Travaux en hauteur",109],
["TH2 – Travaux en hauteur niveau 2 – Initial","travail","Travaux en hauteur",133],
["TH2 – Travaux en hauteur niveau 2 – Recyclage","travail","Travaux en hauteur",134],
["Travaux en hauteur – Spécifique toiture","travail","Travaux en hauteur",7],
["R457 Échafaudage roulant – Initial / Continue","travail","Échafaudage",132],
["Manutention des charges","travail","Gestes et postures",15],
["Gestes et postures au travail – Initial / Recyclage","travail","Gestes et postures",127],
["Gestes & postures manutention – Prévention des risques","travail","Gestes et postures",128],
["Gestes et postures – Au travail","travail","Gestes et postures",16],
["SST – Sauveteur Secouriste du Travail – Initiale","travail","Secourisme",19],
["SST MAC – Maintien et actualisation des compétences","travail","Secourisme",20],
["PSC 1 – Prévention et secours civiques – Initiale","travail","Secourisme",22],
["PSC 1 – Prévention et secours civiques de niveau 1","travail","Secourisme",129],
["PSC 1 – Recyclage","travail","Secourisme",23],
["Habilitation électrique B0 / BE manœuvre / H0V – Initiale","travail","Habilitation électrique",31],
["Habilitation électrique B0 / BE manœuvre / H0V – Recyclage","travail","Habilitation électrique",32],
["Habilitation électrique électricien (BC – BR)","travail","Habilitation électrique",111],
["Attestation – Utilisation de pont roulant","travail","Conduite d'engins",114],
["ACES – Chariots gerbeurs R485 cat. 1 et 2","travail","Conduite d'engins",40],
["ACES – Catégories 1A, 1B, 3, 4, 5","travail","Conduite d'engins",122],
["ACES – Chariots automoteurs – Initiale / Recyclage","travail","Conduite d'engins",41],
["ACES – Plates-formes élévatrices mobiles (PEMP)","travail","Conduite d'engins",42],
["ACES – Engins de chantier – Initiale / Recyclage","travail","Conduite d'engins",44],
["CACES® – Chariots automoteurs – Initiale / Continue","travail","Conduite d'engins",50],
["ADR Base – Transport de matières dangereuses","travail","ADR",117],
["ADR – Produits pétroliers – Initial","travail","ADR",118],
["ADR – Produits pétroliers – Recyclage","travail","ADR",119],
["ADR – Chapitre 1.3 – Initial / Recyclage","travail","ADR",120],
["Organisation de l'évacuation – Guide-file / Serre-file","incendie","Évacuation",59],
["Exercices d'évacuation","incendie","Évacuation",60],
["GF & SF – Guide-file et serre-file – Initial / Continue","incendie","Évacuation",126],
["LCF – Lutte contre le feu – Manipulation des extincteurs","incendie","Lutte contre le feu",56],
["LCF – Initial / Continue","incendie","Lutte contre le feu",125],
["LCF – Mise en application – Initial / Continue","incendie","Lutte contre le feu",123],
["LCFE – Lutte contre le feu avec évacuation","incendie","Lutte contre le feu",57],
["LCFS – Lutte contre le feu spécifique hôpital","incendie","Lutte contre le feu",58],
["EPI – Équipier de première intervention – Initiale","incendie","Équipier de première intervention",62],
["EPI – Équipier de première intervention – Recyclage","incendie","Équipier de première intervention",63],
["EPI option hélistation – Initiale","incendie","Équipier de première intervention",64],
["EPI option hélistation – Recyclage","incendie","Équipier de première intervention",65],
["ARI – Appareil respiratoire isolant – Initiale","incendie","ARI",67],
["Exercice incendie à bord d'un navire","maritime","Incendie à bord",112],
["Entraînement des binômes pompiers lourds aux feux","maritime","Incendie à bord",113],
["CFBS – Formation de base à la sécurité – Initiale","maritime","STCW 2010",115],
["CFBS – Formation de base à la sécurité – Continue","maritime","STCW 2010",116],
["CQALI – Lutte avancée contre l'incendie – Initiale","maritime","STCW 2010",90],
["CQALI – Lutte avancée contre l'incendie – Recyclage","maritime","STCW 2010",91],
["CPL – Certificat de pilote lagonaire","maritime","Transport touristique",93],
["CPL module 1 Sécurité – Recyclage","maritime","Transport touristique",94]
];

/* Objectifs partagés par plusieurs formations */
const O_LIGNE=["Savoir utiliser les EPI adaptés aux différents systèmes de protection en place","Identifier les règles de montage d’une ligne de vie ou d’un point d’ancrage","Savoir installer une ligne de vie et valider son utilisation","Connaître les limites d’utilisation des dispositifs de protection mis en place"];
const O_GP=["Identifier les risques liés à l’activité physique dans le cadre professionnel","Acquérir des postures et une gestuelle réflexe en manutention de charges, afin de limiter la fatigue musculaire et les douleurs dorsales","Appliquer les techniques acquises à la réalité spécifique de l’établissement"];
const O_PSC=["Protéger la victime et les témoins","Alerter les secours d’urgence adaptés","Pratiquer les gestes de secours pour éviter l’aggravation de l’état de la victime en attendant l’arrivée des secours"];
const I_PSC="À l’issue de la formation, chaque stagiaire sera capable d’exécuter correctement les gestes de premiers secours destinés à :";
const O_ELEC=["Connaître le contexte réglementaire et technique du risque électrique","Effectuer en sécurité des travaux au voisinage des installations électriques","Permettre à l’employeur de délivrer l’habilitation correspondante au personnel formé"];
const I_ACES="Situer le rôle des instances et répertorier les obligations imposées au conducteur dans le respect de la réglementation, et être capable d’utiliser un chariot automoteur de manutention à conducteur porté en respectant les règles de conduite et de sécurité, pour lui-même comme pour les tierces personnes.";
const O_LCF=["Connaître les principes de base du feu et de l’extinction","Apprendre à manipuler les différents types d’extincteurs","Acquérir les premiers réflexes face à un feu réel"];
const O_LCFE=["Connaître les principes de base du feu et de son extinction","Appliquer les consignes d’évacuation au sein d’un ERP","Connaître le signal d’alarme, les cheminements et la conduite à tenir pour évacuer et mettre les travailleurs et le public en sécurité en attendant les secours","Apprendre à manipuler les différents types d’extincteurs"];
const O_EVAC=["Connaître le signal d’alarme, les cheminements et la conduite à tenir pour évacuer","Répartir et connaître les missions, les techniques et les consignes d’évacuation"];
const O_CFBS=["Prendre les mesures nécessaires en cas d’abandon du navire et appliquer les techniques individuelles de survie en mer","Réduire au minimum le risque d’incendie et lutter plus efficacement contre un incendie à bord","Délivrer les gestes élémentaires de premiers secours, participer à une consultation télémédicale de niveau 1, appliquer les règles d’hygiène et de prévention à bord"];

const D={
36:{i:"Acquérir un savoir-faire pour intervenir lors de travaux de nettoyage, peinture, manutention, calorifugeage, tuyauterie, etc., sans intervenir sur des équipements soumis à la réglementation ATEX.",o:[],p:29,d:1},
37:{i:"Former les salariés aux risques lors d’une intervention en espace confiné.",o:[],p:32,d:1},
108:{i:"Sensibiliser le personnel au port et à l’usage des équipements de protection individuelle, ainsi qu’à la réglementation en vigueur.",o:[],p:38,d:1},
124:{i:"La formation sur les risques chimiques permet de saisir les dangers liés à la toxicité des produits chimiques. Chaque participant sera en mesure d’adopter la bonne attitude en présence de produits dangereux.",o:["Repérer les caractéristiques physico-chimiques des matières dangereuses","Prévenir les dangers qu’elles présentent","Respecter les consignes de sécurité lors de leur manipulation et de leur stockage"],p:0,d:1},
130:{i:"L’arrimage maintient une marchandise sur un camion, une camionnette ou un autre véhicule sans qu’elle ne se déplace pendant le transport, grâce à des sangles, des chaînes et d’autres accessoires. À ne pas confondre avec l’amarrage.",o:["Réaliser des arrimages courants sur véhicules","Connaître les règles de base pour arrimer une charge sur un véhicule"],p:0,d:1},
131:{i:"",o:["Utiliser en sécurité un harnais antichute, de façon occasionnelle ou régulière","Identifier les risques de chute selon les lieux d’intervention, l’environnement et la nature des travaux","Maîtriser les principes de sécurité relatifs aux accès, travaux et déplacements en hauteur","Reconnaître les moyens de protection collective et individuelle appropriés"],p:0,d:1},
6:{i:"",o:O_LIGNE,p:11,d:1},
109:{i:"",o:O_LIGNE,p:41,d:1},
133:{i:"",o:O_LIGNE,p:0,d:1},
134:{i:"",o:O_LIGNE,p:0,d:1},
7:{i:"",o:O_LIGNE,p:14,d:1},
132:{i:"",o:["Monter, vérifier, utiliser et démonter un échafaudage roulant dans des conditions optimales de travail et de sécurité, en respectant les plans et notices du fabricant","Connaître les préconisations de la recommandation R457"],p:0,d:1},
15:{i:"",o:O_GP,p:26,d:1},
127:{i:"",o:O_GP,p:0,d:1},
128:{i:"",o:O_GP,p:0,d:1},
16:{i:"",o:O_GP,p:56,d:1},
19:{i:"À la fin de la formation de sauveteur secouriste du travail (SST), le participant sera capable de :",o:["Connaître les principes de base de la prévention","Rechercher les risques pour protéger","Examiner une victime et alerter les secours","Secourir une victime jusqu’à sa prise en charge par les secours spécialisés"],p:59,d:1},
20:{i:"À l’issue de ce stage, et en cas d’évaluation favorable, le participant est maintenu et actualisé dans son rôle de SST, afin de :",o:["Intervenir efficacement face à une situation d’accident","Mettre en application ses compétences en prévention au profit de la santé et de la sécurité au travail","Respecter l’organisation de l’entreprise et ses procédures spécifiques"],p:62,d:1},
22:{i:I_PSC,o:O_PSC,p:65,d:1},
129:{i:I_PSC,o:O_PSC,p:0,d:1},
23:{i:I_PSC,o:O_PSC,p:68,d:1},
31:{i:"",o:O_ELEC,p:86,d:1},
32:{i:"",o:O_ELEC,p:89,d:1},
111:{i:"Être chargé de consignation et chargé d’intervention, de dépannage et d’entretien, en respectant les prescriptions de sécurité de la norme NF C 18-510, notamment sur les ouvrages électriques photovoltaïques.",o:[],p:92,d:1},
114:{i:"",o:["Manipuler un pont roulant en toute sécurité","Utiliser rationnellement et sûrement un pont roulant à commande au sol","Acquérir les connaissances en matière de conduite en sécurité"],p:0,d:1},
40:{i:I_ACES,o:[],p:95,d:1},
122:{i:"À la fin de la formation, le stagiaire sera capable de :",o:["Utiliser un chariot automoteur à conducteur porté en respectant les règles de sécurité et de conduite","Effectuer les opérations de maintenance de premier échelon"],p:0,d:1},
41:{i:I_ACES,o:[],p:98,d:1},
42:{i:"Situer le rôle des instances et répertorier les obligations imposées au conducteur dans le respect de la réglementation, et être capable d’utiliser une nacelle en respectant les règles de conduite et de sécurité, pour lui-même comme pour les tierces personnes.",o:[],p:104,d:1},
44:{i:"",o:[],p:204,d:1},
50:{i:"",o:["Conduire et utiliser un chariot automoteur de manutention à conducteur porté dans le respect des règles de sécurité","Vérifier l’aptitude à la conduite des chariots d’une ou plusieurs catégories, conformément à la recommandation R489 de la CNAMTS"],p:107,d:1},
117:{i:"Acquérir les connaissances nécessaires pour transporter des marchandises dangereuses (TMD) conformément aux prescriptions de l’ADR et de l’arrêté TMD en vigueur.",o:[],p:0,d:1},
118:{i:"Acquérir les connaissances nécessaires pour :",o:["Transporter des produits pétroliers en citerne conformément à l’ADR et à l’arrêté TMD en vigueur","Procéder aux livraisons de carburants en cours de transport, telles que définies à l’appendice IV.10 de l’arrêté TMD"],p:0,d:1},
119:{i:"Actualiser les connaissances nécessaires pour :",o:["Transporter des produits pétroliers en citerne conformément à l’ADR et à l’arrêté TMD en vigueur","Procéder aux livraisons de carburants en cours de transport, telles que définies à l’appendice IV.10 de l’arrêté TMD"],p:0,d:1},
120:{i:"La formation au chapitre 1.3 de l’ADR est obligatoire pour toutes les personnes de la chaîne de transport des marchandises dangereuses, y compris les missions de manutention et administratives. Elle rend les équipes autonomes, plus conscientes des risques, et mieux averties des procédures à suivre en amont comme en cas d’incident.",o:[],p:0,d:1},
59:{i:"",o:O_EVAC,p:209,d:1},
60:{i:"",o:O_EVAC,p:125,d:1},
126:{i:"À la fin de la formation, les participants connaîtront le signal d’alarme, les cheminements et la conduite à tenir pour évacuer les locaux.",o:[],p:0,d:1},
56:{i:"",o:O_LCF,p:128,d:1},
125:{i:"",o:["Connaître les principes de base du feu et de l’extinction","Apprendre à manipuler un extincteur","Acquérir les premiers réflexes face à un feu réel"],p:0,d:1},
123:{i:"",o:O_LCFE,p:0,d:1},
57:{i:"",o:O_LCFE,p:131,d:1},
58:{i:"",o:["Connaître les principes de base du feu et de son extinction","Appliquer les consignes d’évacuation dans un établissement de type « U » (soins)","Connaître le signal d’alarme, les cheminements et la conduite à tenir pour évacuer et mettre les patients en sécurité en attendant les secours","Apprendre à manipuler les différents types d’extincteurs"],p:134,d:1},
62:{i:"",o:["Développer la capacité d’analyse et de réaction des équipiers désignés","Acquérir les connaissances théoriques et pratiques élémentaires en sécurité incendie","Intervenir efficacement sur un début d’incendie en attendant l’arrivée des secours","Répartir et connaître les missions, techniques et consignes d’évacuation (guide-file / serre-file)"],p:137,d:1},
63:{i:"",o:["Connaître et maîtriser le risque d’incendie","Intervenir en équipe avec les moyens d’extinction mis à disposition","Connaître les techniques d’intervention et de lutte contre le feu","Savoir utiliser un appareil respiratoire isolant en milieu confiné"],p:140,d:1},
64:{i:"",o:[],p:0,d:0},
65:{i:"",o:[],p:0,d:0},
67:{i:"",o:["S’équiper rapidement d’un appareil respiratoire isolant (ARI)","Utiliser un ARI en toute sécurité","Effectuer les contrôles de sécurité avant, pendant et après le port d’un ARI","Effectuer une reconnaissance et un sauvetage sous ARI si nécessaire","Communiquer efficacement en intervention sous ARI (notions)"],p:143,d:1},
112:{i:"Maintenir à niveau les acquis de l’équipage en matière de commandement et d’intervention sur un feu.",o:[],p:197,d:1},
113:{i:"Répondre à un besoin de pratique, axé sur des mises en situation, afin de garantir une réponse efficace en cas de départ de feu sur un navire.",o:[],p:200,d:1},
115:{i:"Depuis la révision du code STCW (amendements de Manille 2010), tous les marins au commerce et à la plaisance professionnelle doivent être titulaires du CFBS. Pendant la formation, vous recevrez les connaissances requises pour :",o:O_CFBS.concat(["Appliquer les procédures d’urgence, prévenir la pollution du milieu marin, observer des pratiques de travail plus sûres et communiquer plus efficacement"]),p:215,d:1},
116:{i:"Formation de recyclage destinée à toute personne embarquée sur un navire soumis au code STCW, titulaire du CFBS et dont la revalidation est requise. Vous actualiserez les connaissances requises pour :",o:O_CFBS,p:224,d:1},
90:{i:"",o:["Répondre aux exigences de l’arrêté du 26 juillet 2013 relatif au certificat de qualification avancée à la lutte contre l’incendie","Délivrer les prescriptions minimales obligatoires de formation aux techniques avancées de lutte contre l’incendie","Atteindre les normes de compétence minimales en techniques avancées de lutte contre l’incendie"],p:173,d:1},
91:{i:"S’assurer que le candidat possède les compétences minimales requises en matière de commandement, de prévention de l’incendie et de lutte contre l’incendie.",o:[],p:176,d:1},
93:{i:"Être capable de réagir efficacement, pour soi et pour les autres personnes embarquées, en cas de situation d’urgence à bord : personne tombée à la mer, personne accidentée, abandon d’embarcation.",o:[],p:194,d:1},
94:{i:"",o:[],p:0,d:0}
};

/* Mots du quotidien pour une recherche plus instinctive */
const MOTS={36:"explosion gaz",37:"cuve silo",108:"casque gants protection",19:"secourisme premiers secours",20:"secourisme recyclage",22:"secourisme",129:"secourisme",23:"secourisme",56:"extincteur feu",125:"extincteur feu",123:"extincteur feu",57:"extincteur feu",58:"hopital extincteur",62:"pompier",63:"pompier",31:"electricite",32:"electricite",111:"electricite photovoltaique",40:"cariste chariot elevateur",41:"cariste chariot elevateur",50:"cariste chariot elevateur caces",42:"nacelle",44:"pelle chantier",114:"levage",117:"camion citerne",118:"camion citerne carburant",119:"camion citerne carburant",93:"bateau lagon touristique",94:"bateau lagon",115:"marin bateau stcw",116:"marin bateau stcw",90:"marin bateau stcw",91:"marin bateau stcw",112:"bateau navire",113:"bateau navire pompier",131:"harnais",133:"harnais",134:"harnais",7:"toit couvreur",132:"echafaudage",15:"dos port de charges"};

const POLE={travail:"Sécurité au travail",incendie:"Sécurité incendie",maritime:"Maritime"};
const POLE_IMG={travail:"images/secu_travail_harnais.jpg",incendie:"images/secu_incendie_02.jpg",maritime:"images/formation_maritime_01.jpg"};

/* Plannings semestriels (PDF du site actuel) */
const PLANNINGS=[
 {id:"2026-s2-terrestre",annee:2026,sem:"2e semestre",type:"terrestre",pdf:"images/2026-s2-terrestre.pdf"},
 {id:"2026-s2-maritime",annee:2026,sem:"2e semestre",type:"maritime",pdf:"images/2026-s2-maritime.pdf"},
 {id:"2027-s1-terrestre",annee:2027,sem:"1er semestre",type:"terrestre",pdf:"images/2027-s1-terrestre.pdf"},
 {id:"2027-s1-maritime",annee:2027,sem:"1er semestre",type:"maritime",pdf:"images/2027-s1-maritime.pdf"}
];

/* Outils communs */
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'');
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const URL_F=id=>"formation.html?id="+id;
function cherche(t,pole){
  const mots=norm(t).split(/\s+/).filter(Boolean);
  return F.filter(f=>(pole==='all'||f[1]===pole)&&mots.every(m=>norm(f[0]+' '+f[2]+' '+(MOTS[f[3]]||'')).includes(m)));
}
function surligne(txt,t){
  const mots=norm(t).split(/\s+/).filter(m=>m.length>1);if(!mots.length)return esc(txt);
  const n=norm(txt);const marks=new Array(txt.length).fill(false);
  mots.forEach(m=>{let i=n.indexOf(m);while(i>-1){for(let k=i;k<i+m.length;k++)marks[k]=true;i=n.indexOf(m,i+1)}});
  let out='',open=false;
  for(let i=0;i<txt.length;i++){if(marks[i]&&!open){out+='<mark>';open=true}if(!marks[i]&&open){out+='</mark>';open=false}out+=esc(txt[i])}
  return out+(open?'</mark>':'');
}
