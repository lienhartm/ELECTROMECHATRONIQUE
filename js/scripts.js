// -------------------------
// initialisation
// -------------------------
const nomFichier = window.location.pathname.split("/").pop();
const modal = document.getElementById("modal");
const closeBtn = document.getElementById("closeBtn");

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

//console.table(sessionStorage);

// -------------------------
// website navigation display
// -------------------------
function navigationWebSite() {
  const navDiv = document.getElementById("navigation");
  if (!navDiv) return; // Arrête la fonction si la div n'existe pas sur la page

  let chemin = ""; // Variable texte pour construire le fil d'Ariane

  if (sessionStorage.getItem("introduction") === "true" && sessionStorage.getItem("page") === "index") {
    chemin += '> Accueil';
  } else if (sessionStorage.getItem("introduction") === "true" && sessionStorage.getItem("page") !== "index") {
    chemin += '> ' + '<a href="../../">Accueil</a>';
  }

  if (sessionStorage.getItem("type") !== "null") {
    chemin += (chemin ? " > " : "") + `<a href="intro.html">${sessionStorage.getItem("type")}</a>`;
  }

  if (sessionStorage.getItem("page") !== "null" && sessionStorage.getItem("page") === "intro") {
    chemin += (chemin ? " > " : "") + "Introduction";
  } else if (sessionStorage.getItem("page") !== "null" && sessionStorage.getItem("page") === "index") {
    chemin += "";
  } else if (sessionStorage.getItem("page") !== "null" && sessionStorage.getItem("page") !== "intro") {
    chemin += (chemin ? " > " : "") + sessionStorage.getItem("page");
  }

  // Injection du texte final dans la balise HTML
  navDiv.innerHTML = chemin;
}

// Appel automatique de la fonction au chargement
navigationWebSite();

// -------------------------
// website navigation precedent / suivant
// -------------------------
function mettreAJourPagination() {
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");
  if (!prevBtn || !nextBtn) return;

  // 1. Liste exacte des pages dans l'ordre chronologique
  const pages = [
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

