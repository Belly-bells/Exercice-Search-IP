//A. Verifier l'IP
const VerifIP = (ip) => {
  let verifIP = /^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/;
  //Mise à plat des conditions
  if (!verifIP.test(ip)) {
    //Test de l'adresse IP
    return false;
  }
  let verifBloc = ip.split("."); //Mise en tableau
  return verifBloc.every((bloc) => Number(bloc) >= 0 && Number(bloc) <= 255); //Test des éléments du tableau typé répondent à une condition implémenté par la variable verifBloc
  // Le sucre syntaxique return renvoie déjà un booléen donc pas besoin de la procédure conditionnel "IF"
};
//B. Attacher la méthode ".addEventListener" au sucre syntaxtique : async
let msgLoad = document.createElement("div"); //L'élément est crée de toute façon que la réponse soit true (IP OK) ou false (IP PAS OK)
let divy = document.querySelector("div");
divy.appendChild(msgLoad);

document.querySelector("button").addEventListener("click", async (e) => {
  e.preventDefault(); //Bloquer le rechargement de la page
  try {
    msgLoad.classList.remove("msgError"); //Retire la classe dans le cas d'uatres essais
    msgLoad.textContent = "";

    let ip = document.querySelector("#monInput").value;
    if (!VerifIP(ip)) {
      throw new Error("L'IP n'est pas valide, veuillez recommencer"); //Levé d'erreur + message personnalisé
    }
    // afficher "Chargement..." = Elément temporaire du bonus
    msgLoad.textContent = "Chargement...";

    //Dans cette configuration-ci, l'élément risqué est l'utilisation de l'API
    const response = await fetch(`https://ipinfo.io/${ip}/json`); //API;
    const data = await response.json(); //Promesse de réponse
    if (!data || typeof data === undefined || data === null) {
      throw new Error("Données invalides"); //Levé d'erreur + message personnalisé
    }
    msgLoad.textContent = `Bonjour, vous êtes à ${data.city} au code postal ${data.postal} dans la région ${data.region} dans le pays ${data.country} et l'organisation (ou FAI) ${data.org}`;
  } catch (erreur) {
    // afficher message erreur
    msgLoad.classList.add("msgError");
    msgLoad.textContent = erreur.message;
  }
});

//Un autre méthode :
//Vérification de l'IP =>
/*const VerifIP = (ip) => {
  let verifIP = /^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/;
  if (!verifIP.test(ip)) {
    return false;
  }
  let verifBloc = ip.split(".");
  return verifBloc.every((bloc) => Number(bloc) >= 0 && Number(bloc) <= 255);
};
//Variable "msgLoad" =>
let msgLoad = document.createElement("p");
let divy = document.querySelector("div");
divy.appendChild(msgLoad);

//Constante nommé searchIP déclaré comme fonction async =>
const searchIP = async (e) => {
  e.preventDefault();
  let ip = document.querySelector("#monInput").value;
  if (!VerifIP(ip)) {
    //Afficher le message d'erreur
    msgLoad.textContent = "L'IP n'est pas valide, veuillez recommencer";
    return;
  }
  // afficher "Chargement..." = Elément temporaire du bonus
  msgLoad.textContent = "Chargement...";

  //Dans cette configuration-ci, l'élément risqué est l'utilisation de l'API
  try {
    msgLoad.classList.remove("msgError"); //Retire la classe dans le cas d'uatres essais
    const response = await fetch(`https://ipinfo.io/${ip}/json`); //API;
    const data = await response.json(); //Promesse de réponse
    msgLoad.textContent = `Bonjour, vous êtes à ${data.city} au code postal ${data.postal} dans la région ${data.region} dans le pays ${data.country} et l'organisation (ou FAI) ${data.org}`;
  } catch (erreur) {
    // afficher message erreur
    msgLoad.classList.add("msgError");
    msgLoad.textContent = "L'IP n'est pas valide, veuillez recommencer";
  }
};

//Appel de searchIP ave la méthode ".addEventListener" =>
document.querySelector("button").addEventListener("click", searchIP);*/
