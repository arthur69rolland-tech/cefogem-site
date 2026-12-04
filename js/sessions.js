/* =========================================================
   Sessions inter-entreprises (plannings prévisionnels CEFOGEM)
   Recopiées des PDF : 2026 S2 et 2027 S1, terrestre et maritime.

   Écriture des dates (année donnée par le bloc) :
     "15/07"           → une journée
     "14-16/09"        → du 14 au 16 septembre
     "30/11-01/12"     → à cheval sur deux mois
     "08|15/07"        → au choix le 8 OU le 15 juillet (2 sessions)
     "...@Raiatea"     → lieu de la session
   Champ "dem" = formation proposée à la demande (pas de date fixe)
   ids = fiches formation liées (js/data.js)
   ========================================================= */
const DOM_AG={
  travail:{nom:"Sécurité au travail",c:"#022E5E"},
  incendie:{nom:"Sécurité incendie",c:"#E9A800"},
  caces:{nom:"ACES / CACES",c:"#01509F"},
  secourisme:{nom:"Secourisme",c:"#0083CB"},
  maritime:{nom:"Maritime",c:"#2E9BC6"}
};

const PROG=[
/* ---------- 2026 · 2e semestre · terrestre ---------- */
{y:2026,p:"travail",t:"Habilitation électrique – Initiale (niveaux 1 à 3)",ids:[31,111],x:"14-16/09"},
{y:2026,p:"travail",t:"Habilitation électrique – Recyclage (niveaux 1 à 3)",ids:[32],x:"15-17/07,16-18/11"},
{y:2026,p:"travail",t:"Travail en hauteur – niveau 1",d:"7 h",ids:[131],x:"15/07,10/08,16/09,12/10,04/11,07/12"},
{y:2026,p:"travail",t:"Équipements de protection individuelle",d:"3 h 30",ids:[108],x:"01/07,17/08,19/10,08/12"},
{y:2026,p:"travail",t:"Travail en espaces confinés",d:"14 h",ids:[37],x:"06-07/07,21-22/09,29-30/10,14-15/12"},
{y:2026,p:"travail",t:"Travail en hauteur – niveau 2",d:"7 h",ids:[133,134],x:"16/07,17/09,05/11"},
{y:2026,p:"travail",t:"Éco-conduite",d:"3 h 30",ids:[],x:"01/07,16/09,10/11"},
{y:2026,p:"travail",t:"ADR Base + PP – Initial",ids:[117,118],x:"21-25/09"},
{y:2026,p:"travail",t:"ADR Base – Recyclage",ids:[119],x:"28-29/09"},
{y:2026,p:"travail",t:"Échafaudage roulant",d:"7 h",ids:[132],x:"17/07,11/08,18/09,13/10,06/11,09/12"},
{y:2026,p:"travail",t:"Risques chimiques",d:"4 h",ids:[124],x:"24/07,04/09,21/10,10/12"},
{y:2026,p:"travail",t:"Port de l'ARI",d:"7 h",ids:[67],x:"31/07,19/08,11/09,14/10"},
{y:2026,p:"travail",t:"Gestes et postures",d:"3 h 30",ids:[127,128,15,16],x:"08|15/07,03|26/08,03|29/09,09|26/10,17|24/11,02|14/12"},
{y:2026,p:"incendie",t:"Lutte contre le feu",d:"2 h",ids:[56,125],x:"08|15/07,03|26/08,03|30/09,09|26/10,17|25/11,02|14/12"},
{y:2026,p:"incendie",t:"Équipier de première intervention",d:"7 h",ids:[62,63],x:"22/07,24/08,27/10,18/11"},
{y:2026,p:"incendie",t:"Équipier de seconde intervention – ARI",d:"14 h",ids:[67],x:"20-21/08,23-24/09"},
{y:2026,p:"incendie",t:"Gestion de crise – Plan d'opération interne (POI)",d:"18 h",ids:[],x:"23-25/11"},
{y:2026,p:"caces",t:"CACES® R489 cat. 3 – Chariots élévateurs",d:"21 h",ids:[50],x:"07-09/07,12-14/08,21-23/09,21-23/10,16-18/11,07-09/12"},
{y:2026,p:"caces",t:"ACES R486 – Nacelles (PEMP)",d:"14 h",ids:[42],x:"20-21/07,02-03/09,03-04/12"},
{y:2026,p:"caces",t:"ACES R482 – Engins de chantier (pelleteuse)",d:"14 h",ids:[44],x:"06-07/08"},
{y:2026,p:"caces",t:"ACES R489 cat. 3 – Chariots élévateurs",d:"14 h",ids:[41],x:"07-08/07,30-31/07,12-13/08,18-19/08,07-08/09,05-06/10,21-22/10,03-04/11,16-17/11,30/11-01/12,07-08/12"},
{y:2026,p:"caces",t:"ACES R490 – Grue auxiliaire",d:"14 h",ids:[],x:"20-21/08,10-11/09,12-13/11"},
{y:2026,p:"caces",t:"ACES R487 – Grue sur navire",d:"35 h",ids:[],x:"06-10/07"},
{y:2026,p:"caces",t:"ACES R487 – Grue à tour GMA / GME",d:"35 h",ids:[],x:"13-17/07"},
{y:2026,p:"secourisme",t:"Premiers secours citoyen (PSC)",d:"7 h",ids:[22,129,23],x:"02|27/07,06|25/08,02|17/09,01|22/10,03|26/11,01|14/12"},
{y:2026,p:"secourisme",t:"Sauveteur secouriste du travail (SST)",d:"14 h",ids:[19],x:"29-30/07,19-20/08,24-25/09,15-16/10,02-03/12"},
{y:2026,p:"secourisme",t:"MAC SST – Maintien des compétences",d:"7 h",ids:[20],x:"08/07,14/09,23/11"},

/* ---------- 2027 · 1er semestre · terrestre ---------- */
{y:2027,p:"travail",t:"Habilitation électrique – Initiale (niveaux 1 à 3)",ids:[31,111],x:"25-27/01,18-20/05"},
{y:2027,p:"travail",t:"Habilitation électrique – Recyclage (niveaux 1 à 3)",ids:[32],x:"08-10/03"},
{y:2027,p:"travail",t:"Travail en hauteur – niveau 1",d:"7 h",ids:[131],x:"11/01,03/02,15/02,08/03,22/03,07/04,26/04,10/05,26/05,14/06,28/06"},
{y:2027,p:"travail",t:"Équipements de protection individuelle",d:"3 h 30",ids:[108],x:"20/01,12/03,30/04,08/06"},
{y:2027,p:"travail",t:"Travail en espaces confinés",d:"14 h",ids:[37],x:"04-05/02,24-25/03,26-27/04,09-10/06"},
{y:2027,p:"travail",t:"Travail en hauteur – niveau 2",d:"7 h",ids:[133,134],x:"12/01,16/02,23/03,08/04,11/05,29/06"},
{y:2027,p:"travail",t:"Éco-conduite",d:"3 h 30",ids:[],x:"12/02,01/03,11/06"},
{y:2027,p:"travail",t:"ADR Base – Initial",ids:[117],x:"01-03/02"},
{y:2027,p:"travail",t:"ADR Base – Recyclage",ids:[119],x:"04-05/02"},
{y:2027,p:"travail",t:"ADR Produits pétroliers – Initial",ids:[118],x:"08-09/02"},
{y:2027,p:"travail",t:"Échafaudage roulant",d:"7 h",ids:[132],x:"13/01,04/02,17/02,24/03,09/04,27/04,12/05,27/05,15/06,30/06"},
{y:2027,p:"travail",t:"Risques chimiques",d:"4 h",ids:[124],x:"24/01,12/03,05/05,11/06"},
{y:2027,p:"travail",t:"Port de l'ARI",d:"7 h",ids:[67],dem:1},
{y:2027,p:"travail",t:"Gestes et postures",d:"3 h 30",ids:[127,128,15,16],x:"06/01,15/01,04/02,17/02,08/03,19/03,06/04,19/04,05/05,21/05,04/06,21/06"},
{y:2027,p:"incendie",t:"Lutte contre le feu",d:"2 h",ids:[56,125],x:"06/01,15/01,04/02,17/02,08/03,19/03,06/04,19/04,21/05,04/06,21/06"},
{y:2027,p:"incendie",t:"Lutte contre le feu avec évacuation",d:"3 h",ids:[57,123],x:"12/02,03/03,14/04,05/05,24/05,11/06"},
{y:2027,p:"incendie",t:"Équipier de première intervention",d:"7 h",ids:[62,63],x:"11/02,07/04,03/05"},
{y:2027,p:"incendie",t:"Équipier de seconde intervention – ARI",d:"14 h",ids:[67],x:"18-19/02,30-31/03,21-22/04,17-18/06"},
{y:2027,p:"incendie",t:"Gestion de crise – Plan d'opération interne (POI)",d:"18 h",ids:[],x:"12-14/04"},
{y:2027,p:"incendie",t:"Exercice d'évacuation",ids:[60,59,126],dem:1},
{y:2027,p:"caces",t:"ACES R489 cat. 3 – Chariots élévateurs",d:"14 h",ids:[41],x:"06-07/01,20-21/01,10-11/02,15-16/02,08-09/03,22-23/03,13-14/04,28-29/04,10-11/05,25-26/05,14-15/06,30/06-01/07"},
{y:2027,p:"caces",t:"ACES R486 – Nacelles (PEMP)",d:"14 h",ids:[42],x:"18-19/01,17-18/03,03-04/05,21-22/06"},
{y:2027,p:"caces",t:"ACES R482 – Engins de chantier (pelleteuse)",d:"14 h",ids:[44],x:"18-19/01,15-16/03"},
{y:2027,p:"caces",t:"ACES R482 – Autres engins de chantier",d:"14 h",ids:[44],dem:1},
{y:2027,p:"caces",t:"CACES® R489 cat. 3 – Chariots élévateurs",d:"21 h",ids:[50],x:"20-22/01,15-17/02,08-10/03,13-15/04,25-27/05,14-16/06"},
{y:2027,p:"caces",t:"ACES R490 – Grue auxiliaire",d:"14 h",ids:[],x:"08-09/02,05-06/04"},
{y:2027,p:"caces",t:"ACES R487 – Grue sur navire",d:"35 h",ids:[],x:"11-17/02"},
{y:2027,p:"secourisme",t:"Premiers secours citoyen (PSC)",d:"7 h",ids:[22,129,23],x:"07/01,13/01,26/01,09/02,23/02,10/03,17/03,05/04,15/04,27/04,14/05,20/05,01/06,30/06"},
{y:2027,p:"secourisme",t:"Sauveteur secouriste du travail (SST)",d:"14 h",ids:[19],x:"27-28/01,19-20/04,07-08/06"},
{y:2027,p:"secourisme",t:"MAC SST – Maintien des compétences",d:"7 h",ids:[20],x:"24/02,12/04,31/05"},

/* ---------- Maritime (sous réserve de remplissage) ---------- */
{y:2026,p:"maritime",t:"CFBS – BCPC M1 / CIN PCM M1",ids:[115],x:"20-28/07,24/08-01/09,02-10/11"},
{y:2026,p:"maritime",t:"CFBS – Formation continue",ids:[116],x:"29/06-03/07,14-18/09@Raiatea,28/09-02/10@Tahiti,19-23/10,23-27/11"},
{y:2026,p:"maritime",t:"CAEERS – Formation continue",ids:[],x:"25/09,14/12"},
{y:2026,p:"maritime",t:"CQALI – Formation continue",ids:[91],x:"01-02/07,23-24/09,08-09/12"},
{y:2026,p:"maritime",t:"CPL – Certificat de pilote lagonaire",ids:[93],x:"15/07-28/08@Moorea,07/09-23/10@Raiatea,05/10-27/11@Tahiti"},
{y:2027,p:"maritime",t:"CFBS – BCPC M1 / CIN PCM M1",ids:[115],x:"25/01-02/02,08/02-16/02,15-23/03,26/04-04/05,31/05-08/06"},
{y:2027,p:"maritime",t:"CFBS – Formation continue",ids:[116],x:"11-15/01,15-19/03,12-16/04,28/06-02/07"},
{y:2027,p:"maritime",t:"CAEERS – Formation continue",ids:[],x:"20/01,24/03,22/04"},
{y:2027,p:"maritime",t:"CQALI – Formation continue",ids:[91],x:"18-19/01,22-23/03,20-21/04"},
{y:2027,p:"maritime",t:"CPL – Certificat de pilote lagonaire",ids:[93],x:"25/01-10/03@Moorea,15/03-28/04@Raiatea,10/05-23/06@Papeete"},
{y:2027,p:"maritime",t:"CAEERS",ids:[],dem:1},
{y:2027,p:"maritime",t:"CQALI – Initial",ids:[90],dem:1},
{y:2027,p:"maritime",t:"CPL PCM",ids:[],dem:1},
{y:2027,p:"maritime",t:"SNP",ids:[],dem:1}
];

/* ---------- Transformation en sessions datées ---------- */
const MOIS=["janvier","février","mars","avril","mai","juin","juillet","août","septembre","octobre","novembre","décembre"];
const MOIS_C=["janv.","févr.","mars","avr.","mai","juin","juil.","août","sept.","oct.","nov.","déc."];
const JOURS=["dim.","lun.","mar.","mer.","jeu.","ven.","sam."];
function _d(y,txt,mDefaut){const [j,m]=txt.split('/');return new Date(y,(m?+m:mDefaut)-1,+j)}
const SESSIONS=[];
PROG.forEach((f,fi)=>{
  if(f.dem||!f.x)return;
  f.x.split(',').forEach(tok=>{
    let [dates,lieu]=tok.split('@');
    const add=(s,e,alt)=>SESSIONS.push({f:fi,s,e:e||s,lieu:lieu||'',alt:!!alt});
    if(dates.includes('|')){const [jj,m]=dates.split('/');jj.split('|').forEach(j=>add(new Date(f.y,m-1,+j),null,true))}
    else if(dates.includes('-')){const [a,b]=dates.split('-');const e=_d(f.y,b);add(a.includes('/')?_d(f.y,a):new Date(f.y,e.getMonth(),+a),e)}
    else add(_d(f.y,dates));
  });
});
SESSIONS.sort((a,b)=>a.s-b.s||a.e-b.e);
const A_LA_DEMANDE=PROG.filter(f=>f.dem);
const AUJ=(()=>{const d=new Date();d.setHours(0,0,0,0);return d})();

function fmtJour(d){return d.getDate()+' '+MOIS[d.getMonth()]}
function fmtPeriode(s){
  if(+s.s===+s.e)return JOURS[s.s.getDay()]+' '+fmtJour(s.s)+' '+s.s.getFullYear();
  const memeMois=s.s.getMonth()===s.e.getMonth();
  return 'du '+(memeMois?s.s.getDate():fmtJour(s.s))+' au '+fmtJour(s.e)+' '+s.e.getFullYear();
}
/* Prochaines sessions liées à une fiche formation */
function sessionsFormation(id,n){return SESSIONS.filter(s=>s.e>=AUJ&&PROG[s.f].ids.includes(id)).slice(0,n||99)}
function prochainesSessions(n){return SESSIONS.filter(s=>s.e>=AUJ).slice(0,n)}
