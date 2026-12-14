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

if (nomFichier === "") {
  sessionStorage.setItem("page", "index");
  sessionStorage.setItem("type", "null");
  //console.table(sessionStorage);
} else  if (nomFichier != "") {
  sessionStorage.setItem("page", nomFichier.replace(".html", ""));
  let numero = nomFichier.replace(/\D/g, "");
  if (numero === "" && sessionStorage.getItem("page") === "intro") {
    numero = 0;
  } else if (numero === "" && sessionStorage.getItem("page") === "index") {
    numero = "null";
  }
  sessionStorage.setItem("n", numero);
  console.table(sessionStorage);
}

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

