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
  const nStr = sessionStorage.getItem("n");

  // Si on n'est pas sur une page numérotée (ex: index.html), on ne fait rien
  if (!prevBtn || !nextBtn || nStr === null) return;

  const n = parseInt(nStr, 10);
  const totalLecons = 5; // Nombre maximal de leçons dans votre dossier M1

  // --- Gestion du lien PRECEDENT ---
  if (n <= 0) {
    // Sur intro.html (n = 0), pas de page précédente : on grise ou masque le lien
    prevBtn.style.visibility = "hidden"; 
  } else if (n === 0) {
    prevBtn.href = "intro.html";
  } else {
    prevBtn.href = `lesson-${n - 1}.html`;
  }

  // --- Gestion du lien SUIVANT ---
  if (n >= totalLecons) {
    // Sur lesson-5.html (n = 5), pas de page suivante
    nextBtn.style.visibility = "hidden";
  } else {
    nextBtn.href = `lesson-${n + 1}.html`;
  }
}

mettreAJourPagination();

