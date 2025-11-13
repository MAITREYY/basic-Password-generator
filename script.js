const characters = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9","~","`","!","@","#","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?",
"/"];

let passOne = document.querySelector(".pass1");
let passTwo = document.querySelector(".pass2");
let Btn = document.querySelector(".Btn");

let passStorage = ""
function generate (){
    passStorage = ""
    for(let i = 0; i <= 15; i++){
        let random = Math.floor(Math.random() * characters.length);
        passStorage += characters[random];
 }
 return passStorage
}

Btn.addEventListener("click",function() {
    passOne.textContent = generate();
    passTwo.textContent = generate();
});