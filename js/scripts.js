// -------------------------
// initialisation
// -------------------------
const nomFichier = window.location.pathname.split("/").pop();
const type = window.location.pathname.split("/")[3];
const modal = document.getElementById("modal");
const closeBtn = document.getElementById("closeBtn");

console.log(type);

// -------------------------
// modal information
// -------------------------
function openModal(x) {
    if (!x) {
        modal.classList.add("show");
        sessionStorage.setItem("introduction", "true");
        //console.table(sessionStorage);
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
      const modele = bouton.dataset.type;
      // Sauvegarde dans localStorage pour les autres pages
      sessionStorage.setItem("type", modele);
    });
});

if (nomFichier === "" || nomFichier === "index.html") {
  sessionStorage.setItem("page", "index");
  sessionStorage.removeItem("type");
  sessionStorage.removeItem("n");
} else {
  const pageSansExt = nomFichier.replace(".html", "");
  sessionStorage.setItem("page", pageSansExt);

  let numero = nomFichier.replace(/\D/g, "");
  if (pageSansExt === "intro") {
    numero = 0;
  }
  sessionStorage.setItem("n", numero);
}

console.table(sessionStorage);

// -------------------------
// website navigation display
// -------------------------
function navigationWebSite() {
  const navDiv = document.getElementById("navigation");
  if (!navDiv) return;

  const intro = sessionStorage.getItem("introduction");
  const type = sessionStorage.getItem("type");
  const page = sessionStorage.getItem("page");

  let chemin = "";

  // 1. Lien Accueil
  if (intro === "true") {
    if (page === "index") {
      chemin += "> Accueil";
    } else {
      chemin += '> <a href="../../">Accueil</a>';
    }
  }

  // 2. Modèle (M1 / M2) - parenthèse corrigée et vérification complète de null
  if (type && type !== "null" && page !== "index") {
    chemin += (chemin ? " > " : "") + `<a href="intro.html">${type}</a>`;
  }

  // 3. Page actuelle (hors accueil)
  if (page && page !== "null" && page !== "index") {
    if (page === "intro") {
      chemin += (chemin ? " > " : "") + "Introduction";
    } else {
      chemin += (chemin ? " > " : "") + page;
    }
  }

  navDiv.innerHTML = chemin;
}

navigationWebSite();

// Appel automatique de la fonction au chargement
navigationWebSite();

// -------------------------
// website navigation precedent / suivant
// -------------------------
function mettreAJourPagination() {
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");
  const accueil = document.getElementById("accueil");
  if (!prevBtn || !nextBtn || !accueil) return;
  
accueil.addEventListener("click", () => {
  //location.assign("https://github.com/lienhartm/ELECTROMECHATRONIQUE");
  location.assign("http://localhost/OSOYOO/");
});

  // 1. Liste exacte des pages dans l'ordre chronologique
  const pages = [
    "index.html",
    "intro.html",
    "lesson-1.html",
    "lesson-2.html",
    "lesson-3A.html",
    "lesson-3B.html",
    "lesson-4.html",
    "lesson-5.html"
  ];

  // 2. Récupérer le nom du fichier actuel dans l'URL
  const fichierActuel = window.location.pathname.split("/").pop();
  const index = pages.indexOf(fichierActuel);

  // Si la page actuelle n'est pas dans la liste (ex: index.html), on arrête
  if (index === -1) return;

  // 3. Lien PRECEDENT
  if (index === 0) {
    prevBtn.style.visibility = "hidden";
  } else {
    prevBtn.href = pages[index - 1];
  }

  // 4. Lien SUIVANT
  if (index === pages.length - 1) {
    nextBtn.style.visibility = "hidden";
  } else {
    nextBtn.href = pages[index + 1];
  }
}

mettreAJourPagination();

