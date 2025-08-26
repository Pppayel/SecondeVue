// Vérifie que le JS fonctionne
console.log("SecondeVue est bien en ligne !");

// Affiche une alerte à l'ouverture de la page
window.addEventListener('DOMContentLoaded', () => {
    alert("Bienvenue sur SecondeVue 👓");
});

// Exemple : changer le texte d'un élément
const header = document.querySelector('header h1');
if (header) {
    header.textContent = "👓 SecondeVue - Site prêt !";
}
