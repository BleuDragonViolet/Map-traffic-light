let themeEnAttente = 'default';

// =============================================
// SONS — configuration
// =============================================

// Listes des fichiers disponibles dans chaque dossier
// → Ajoute ici le nom exact du fichier quand tu en mets un nouveau dans sound/bip/ ou sound/321/
const fichiersBip = [
    "Simple Bip.mp3",
    "Bip Duck.mp3",
    "Police radio.mp3",
];

const fichiers321 = [
    "3-2-1-Simple Run.mp3",
    "3-2-1-Super Smash Bros.mp3",
    "3-2-1-Go (Boîte de nuit).mp3",
];

// Sons actifs (chargés depuis localStorage, ou valeurs par défaut)
let sonBipChoisi  = localStorage.getItem('sonBip')  || "Simple Bip.mp3";
let son321Choisi  = localStorage.getItem('son321')  || "3-2-1-Simple Run.mp3";

// Remplir les <select> au chargement
function chargerSons() {
    const selBip = document.getElementById('selectBip');
    const sel321 = document.getElementById('select321');

    selBip.innerHTML = '';
    sel321.innerHTML = '';

    fichiersBip.forEach(f => {
        const o = document.createElement('option');
        o.value = f;
        o.textContent = f.replace('.mp3', '');
        if (f === sonBipChoisi) o.selected = true;
        selBip.appendChild(o);
    });

    fichiers321.forEach(f => {
        const o = document.createElement('option');
        o.value = f;
        o.textContent = f.replace('.mp3', '');
        if (f === son321Choisi) o.selected = true;
        sel321.appendChild(o);
    });
}

// Tester un son depuis le popup
function testerSon(type) {
    const fichier = type === 'bip'
        ? document.getElementById('selectBip').value
        : document.getElementById('select321').value;
    jouerSon(`sound/${type}/${fichier}`);
}

// Jouer un fichier audio
function jouerSon(chemin) {
    const audio = new Audio(chemin);
    audio.play().catch(() => {
        console.warn("Son bloqué par le navigateur. Interagissez d'abord avec la page.");
    });
}

// Appliquer les choix et fermer le popup
function appliquerParams() {
    sonBipChoisi = document.getElementById('selectBip').value;
    son321Choisi = document.getElementById('select321').value;
    localStorage.setItem('sonBip', sonBipChoisi);
    localStorage.setItem('son321', son321Choisi);
    fermerParams();
}

// On récupère les éléments HTML une seule fois
const navPanel    = document.getElementById('navPanel');
const fleche      = document.getElementById('fleche');
const popupTheme  = document.getElementById('popupTheme');
const overlayTheme= document.getElementById('overlayTheme');
const popupParams = document.getElementById('popupParams');
const overlayParams= document.getElementById('overlayParams');




function toggleNav() {

    navPanel.classList.toggle('ouvert');


    fleche.classList.toggle('retournee');
}


function ouvrirTheme() {


    overlayTheme.classList.add('visible');
    popupTheme.classList.add('visible');
}

function fermerTheme() {
    overlayTheme.classList.remove('visible');
    popupTheme.classList.remove('visible');
}


function choisirTheme(theme) {
    themeEnAttente = theme; 

   
    document.getElementById('carteDefault').classList.toggle('active', theme === 'default');
    document.getElementById('carteSombre').classList.toggle('active', theme === 'sombre');
}

function appliquerTheme() {
    if (themeEnAttente === 'sombre') {
        document.body.classList.add('sombre');
    } else {
        document.body.classList.remove('sombre');
    }
    fermerTheme();
}


function ouvrirParams() {
    chargerSons();
    overlayParams.classList.add('visible');
    popupParams.classList.add('visible');
}

function fermerParams() {
    overlayParams.classList.remove('visible');
    popupParams.classList.remove('visible');
}


function changeCity() {
    const city = document.getElementById("VilleEntrée").value;
    const map  = document.getElementById("mapiFrame");

    if (city.trim() !== "") {
        map.src = "https://maps.google.com/maps?q=" + encodeURIComponent(city) + "&output=embed";
    }
}

function locateMe() {
    // Géolocalisation du navigateur
    if (!navigator.geolocation) {
        alert("Ton navigateur ne supporte pas la géolocalisation.");
        return;
    }

    navigator.geolocation.getCurrentPosition(function(pos) {
        const lat = pos.coords.latitude;
        const lng = pos.coords.longitude;
        const map = document.getElementById("mapiFrame");
        map.src = `https://maps.google.com/maps?q=${lat},${lng}&output=embed`;
    }, function() {
        alert("Impossible de te localiser.");
    });
}