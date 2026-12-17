// -------------------------
// initialisation
// -------------------------
const nomFichier = window.location.pathname.split("/").pop();
const type = window.location.pathname.split("/")[3];
const modal = document.getElementById("modal");
const closeBtn = document.getElementById("closeBtn");

// -------------------------
// modal information
// -------------------------
function openModal(x) {
    if (!x) {
        modal.classList.add("show");
        sessionStorage.setItem("introduction", "true");
    }
}

if (closeBtn) {    
    function closeModal() { 
        modal.classList.remove("show");
    }

    closeBtn.addEventListener("click", closeModal);
        
    /* Close when clicking outside the modal box */
    modal.addEventListener("click", function (event) {
        if (event.target === modal) {
          closeModal();
        }
    });

    /* Close when pressing Escape */
    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
          closeModal();
        }
    });
}

// -------------------------
// website navigation
// -------------------------
document.querySelectorAll("a").forEach(bouton => {
    bouton.addEventListener("click", () => {
    });
});

//console.table(sessionStorage);

// -------------------------
// website navigation display
// -------------------------
function navigationWebSite() {
  const navDiv = document.getElementById("navigation");
  if (!navDiv) return;

  let chemin = "";
  const listUrl = window.location.pathname.split("/");

  if (listUrl.length <= 3) chemin += "Accueil";

  if (listUrl[3]) chemin += ` > ${listUrl[3]}`;
  if (listUrl[4]) chemin += ` > ${listUrl[4]}`;

  navDiv.innerHTML = chemin;
}

navigationWebSite();

// -------------------------
// website navigation precedent / suivant
// -------------------------
function mettreAJourPagination() {
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");
  const accueil = document.getElementById("accueil");
  if (!prevBtn || !nextBtn || !accueil) return;

  // Nombre total de pages par kit (ex: 8 pages = page-0.html à page-7.html)
  const pages = {
    "OSOYOO": { "M1": 8, "M2": 9 }
  };

  // Retour à l'accueil (fonctionne sur localhost ET sur GitHub Pages)
  accueil.addEventListener("click", (e) => {
    e.preventDefault();
    location.assign("/ELECTROMECHATRONIQUE/");
  });

  // Découpage de l'URL : ex. ["", "ELECTROMECHATRONIQUE", "html", "OSOYOO", "M1", "page-0.html"]
  const listUrl = window.location.pathname.split("/").filter(Boolean);
  const fichierActuel = listUrl.pop() || ""; // "page-0.html"
  const modele = listUrl.pop();              // "M1" ou "M2"
  const marque = listUrl.pop();              // "OSOYOO"

  // Récupérer le nombre de pages pour cette marque et ce modèle
  const totalPages = pages[marque]?.[modele];
  if (!totalPages) return;

  // Extraire le numéro de la page actuelle (ex: "page-2.html" -> 2)
  const match = fichierActuel.match(/page-(\d+)\.html$/);
  if (!match) return; // Arrête si on n'est pas sur un fichier page-X.html

  const index = parseInt(match[1], 10);

  // Lien PRECEDENT (sans modifier la variable index)
  if (index <= 0) {
    prevBtn.style.visibility = "hidden";
  } else {
    prevBtn.href = `page-${index - 1}.html`;
  }

  // Lien SUIVANT
  if (index >= totalPages - 1) {
    nextBtn.style.visibility = "hidden";
  } else {
    nextBtn.href = `page-${index + 1}.html`;
  }
}

mettreAJourPagination();

