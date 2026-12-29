/* ============================================================
   VOS RÉGLAGES : tout ce que vous pouvez changer sans risque
   ============================================================ */
window.REGLAGES_SITE={
 // Bandeau tout en haut du site. Laissez '' quand vous avez démarré.
 ouverture:'Ouverture mi-janvier 2027. Vous pouvez déjà envoyer votre demande.',
 // L'assistant « Une question ? » en bas à droite. Mettez false pour l'enlever.
 assistant:true,
 // Places en abonnement pro. Changez "restantes" quand vous signez ou perdez un contrat.
 // Mettez toujours le vrai chiffre. Pour cacher le compteur : restantes:null
 places:{total:60,restantes:60},
 tarif:{zone1:50,zone2:60,heure:60,samedi:.25,tva:.2}, // prix HT
 // Vos chantiers : ajoutez une ligne par photo avant/après, la section apparaît toute seule.
 // Exemple : {avant:'/volet-avant.jpg',apres:'/volet-apres.jpg',texte:'Moteur de volet remplacé à Sierentz'},
 chantiers:[
 ]
};

/* Charge l'assistant : ne pas modifier */
if(window.REGLAGES_SITE.assistant)(()=>{const a=document.createElement('script');a.src=new URL('assistant.js',document.currentScript.src).href;a.defer=true;document.head.append(a)})();
