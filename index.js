const characters = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9","~","`","!","@","#","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?",
"/"];
let genaratePsdHold = ''
let psdEl1 = document.getElementById("psd-el-1")
let psdEl2 = document.getElementById("psd-el-2")

function randomPassword() {
    for (let i = 0; i < 15; i++) {
        genaratePsdHold += characters[Math.floor(Math.random() * characters.length)]
    } 
}


function genarate() {
    randomPassword()
    psdEl1.textContent = genaratePsdHold
    genaratePsdHold = ''
    randomPassword()
    psdEl2.textContent = genaratePsdHold
    genaratePsdHold = ''
}


