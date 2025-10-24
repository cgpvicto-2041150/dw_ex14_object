const livres = [
    { titre: "1984", auteur: "George Orwell", annee: 1949, disponible: true },
    { titre: "Le Seigneur des anneaux", auteur: "J.R.R. Tolkien", annee: 1954, disponible: false },
    { titre: "Dune", auteur: "Frank Herbert", annee: 1965, disponible: true },
    { titre: "Fahrenheit 451", auteur: "Ray Bradbury", annee: 1953, disponible: true },
    { titre: "Le messie de Dune", auteur: "Frank Herbert", annee: 1969, disponible: true },
];

//Partie 1

console.log(livres[0].titre);
console.log(livres.length);
console.table(livres);

livres.forEach((livre) =>{
    console.log(livre.titre +", "+ livre.auteur);
});

//Partie 2

livres.push({ titre: "Neuromancien", auteur: "William Gibson", annee: 1984, disponible: false });
for(let livre of livres){
    if(livre.titre === "Le Seigneur des anneaux"){
        livre.disponible = true;
    } else{
        continue;
    }
}

const indexLivre = livres.findIndex(livre => livre.titre === "Fahrenheit 451");
livres.splice(indexLivre, 1);

//Partie 3

const livresDispo = livres.filter((livre) => {
    return livre.disponible = true;
});

console.table(livresDispo);

for(let livre of livresDispo){
    if(livre.annee < 1960){
        console.log(livre.titre);
    } else{
        continue;
    }
}

let frank = false;
for(let livre of livresDispo){
    if(livre.auteur === "Frank Herbert"){
        frank = true;
    }
    else{
        continue;
    }
}
if(frank = true){
    console.log("Livres trouvés : Dune, Le messie de Dune");
}else{
    console.log("Aucun livre de Frank Herbert trouvé.");
}

// Partie 4

function afficherCatalogue(livres){

    livres.sort((a, b) => a.annee - b.annee);
    console.log("=== Catalogue des livres ===")

    const catalogue = livres.map(livre => {
        const dispo = livre.disponible ? "Disponible" : "Non disponible";
        return `=> ${livre.titre} (${livre.auteur}, ${livre.annee}) - ${dispo}`;
    });

    console.log(catalogue.join('\n'));
}

afficherCatalogue(livres);

//Partie 5

function rechercherLivre(){

    let auteurRecherche = prompt("Entrez le nom de l'auteur");

    let livreTrouve = livres.filter(livre =>livre.auteur === auteurRecherche);
    if(livreTrouve.length > 0){
        alert("Livres trouvés : \n" + livreTrouve.map(livre => livre.titre).join('\n'));
    } else {
       alert(`Aucun livre de ${auteurRecherche} trouvé.`);
    }

}