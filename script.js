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




