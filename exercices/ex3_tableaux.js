let notes = [12, 8, 15, 10, 7];

// 1. Calcul de la moyenne
let somme = 0;
for(let i = 0; i < notes.length; i++) {
    somme += notes[i];
}
let moyenne = somme / notes.length;

// 2. La meilleure note (en utilisant Math.max)
let meilleureNote = Math.max(...notes);

// 3. Le nombre de notes >= 10
let notesSup10 = 0;
for(let i = 0; i < notes.length; i++) {
    if(notes[i] >= 10) {
        notesSup10++;
    }
}

// Affichage du résumé
console.log(`--- Résumé des notes ---`);
console.log(`Moyenne : ${moyenne}`);
console.log(`Meilleure note : ${meilleureNote}`);
console.log(`Nombre de notes >= 10 : ${notesSup10}`);