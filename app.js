//Variables 
const dice = [
    "./Assets/dice1.png", "./Assets/dice-side-no.2.png", "./Assets/dice-side-no.3.png", "./Assets/dice-side-no.4.png", "./Assets/dice-side-no.5.png", "./Assets/dice-side-no.6.png"]

//Functions

const dice1 = document.getElementById("box1")
const dice2 = document.getElementById("box2")
const dice3 = document.getElementById("box3")
const dice4 = document.getElementById("box4")
const dice5 = document.getElementById("box5")

// dice1.src = "./Assets/dice-side-no.5.png"

const rollDice = ()=>{
    diceIdx = Math.floor(Math.random()*dice.length)
    console.log(Math.floor(Math.random()*dice.length))
    dice1.src = dice[diceIdx]
    console.log(dice1.src)
};


const rollAllDice= ()=>{
    rollDice()
    rollDice()
    rollDice()
    rollDice()
    rollDice()
}

//Catched References
const spinButtonElement= document.querySelector("#button")
const numberOfSpinsElement= document.getElementById("spinning")
const zeroNumbersElement= document.getElementById("zero-spins")
let numberOfSpins= 14

//Game Rules

//EventListeners
spinButtonElement.addEventListener('click', () => {
    numberOfSpins--
    rollAllDice()
    numberOfSpinsElement.innerHTML = numberOfSpins
    if (numberOfSpins===0) {
        zeroNumbersElement.innerHTML = "Better Luck Next Time!"
    }
  });
