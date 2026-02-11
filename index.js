// Oppgave 1
// Finn lengden på dette: «ABCDEFGHIJKLMNOPQRSTUVWXYZ» 

var word = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
var length = word.length;

console.log(length);

// Oppgave 2
var stringOne = "I want to go home"

if (stringOne.length > 0) {
    console.log("The string is not empty.");
} else {
    console.log("The string is empty.");
}

// Oppgave 3
// Finn posisjonen (indeksen) til bokstaven W i setningen «HELLO WORLD». 

var sentence = "HELLO WORLD";
var indexOfW = sentence.indexOf("W");
console.log(indexOfW);

// Oppgave 4
// Hva er forskjellen mellom charAt()- og at()-metodene? Skriv ditt svar som kommentar på JS-filen, ikke her på Word-dokumentet. 

// svar:
// charAt() er en eldre metode, mens at() er en nyere metode som kan innehodle negative indekser

// Oppgave 5
// Slice tar en del av en string og retunerer den delen av stringen som en egen string.

// Substring en nesten det samme som slice, men Substring tar values som er mindre en 0 og behandler dem som 0.

// Substr er nesten det samme som slice, men i substr er den andre parameteren lengden på stringen som blir retunert.

// Oppgave 6
var tekst1 = "Apple, Banana, Kiwi";
var tekstbanana = tekst1.slice(7, 13);
console.log(tekstbanana);

// Oppgave 7
var tekst2 = "Apple, Banana, Kiwi";
var tekstbanana2 = tekst2.substring(7, 13);
console.log(tekstbanana2);

// Oppgave 8
var tekst3 = "Apple, Banana, Kiwi";
var tekstbanana3 = tekst3.substr(7, 6);
console.log(tekstbanana3);

// Oppgave 9
var tekst4 = "Hello World!";
var stringEn = tekst4.toUpperCase();
console.log(stringEn);

// Oppgave 10
var tekst5 = "Hello World!";
var stringTo = tekst5.toLowerCase();
console.log(stringTo);

// Oppgave 11
var tekst6 = "     Røyken Vidregående Skole     ";
var stringTre = tekst6.trim().split(" ");
console.log(stringTre);

// Oppgave 12
var tekst7 = "bob";
var stringfire = tekst7.split("").reverse().join("");
if (tekst7 === stringfire) {
    console.log("The string is a palindrome.");
} else {
    console.log("The string is not a palindrome.");
}

// Oppgave 13
var tekst8 = "serdar";
var stringfem = tekst8.split("").sort().join("");
console.log(stringfem);

// Oppgave 14
var count = 0;
var tekst9 = "Welcome to Norge";
var tekst10 = "e";

var stringseks = tekst9.split("");

stringseks.forEach(strignsyv => {
    if (strignsyv == tekst10) {
        count = count + 1;
    }
});

console.log(count);