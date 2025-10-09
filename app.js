//Variables 
const dice = [
    "./Assets/dice1.png", "./Assets/dice-side-no.2.png", "./Assets/dice-side-no.3.png", "./Assets/dice-side-no.4.png", "./Assets/dice-side-no.5.png", "./Assets/dice-side-no.6.png"]

//Catched References
const spinButtonElement= document.querySelector("#button")
const numberOfSpinsElement= document.getElementById("spinning")
const zeroNumbersElement= document.getElementById("zero-spins")
let numberOfSpins= 14

//Functions & Game Rules

const dice1 = document.getElementById("box1")
const dice2 = document.getElementById("box2")
const dice3 = document.getElementById("box3")
const dice4 = document.getElementById("box4")
const dice5 = document.getElementById("box5")

const diceArray =[dice1, dice2, dice3, dice4, dice5]
const rollDice = ()=>{
    matchingDice = []
    const diceValueArray = []
    numberOfSpins--
    console.log('number of spins reduced', numberOfSpins)
    diceArray.forEach((die) => {
     let dieValue = Math.floor(Math.random()*dice.length)
     diceValueArray.push(dieValue+1)
     die.src = dice[dieValue]
    // const matchingDice = diceValueArray.reduce((acc, item) => {
    //     acc[item] = (acc[item] || 0) + 1
    //     // if (acc[item] === 2) {
    //     //     console.log('number of spins before adding', numberOfSpins)
    //     //     numberOfSpins++
    //     // }
    //     matchingPairs()
    //     return acc
    // }, {})
    matchingPairs()
    })
};

function matchingPairs(diceValueArray) {
    const counts = diceValueArray.reduce((acc, item) => {
        acc[item] = (acc[item] || 0) + 1
        return acc
    }, {})
    console.log(counts)
    return Object.keys(counts).filter(key => counts[key] >= 2).map(Number)
}

//Scoring 

//EventListeners
spinButtonElement.addEventListener('click', () => {
    rollDice()
    numberOfSpinsElement.innerHTML = numberOfSpins
    if (numberOfSpins===0) {
        zeroNumbersElement.innerHTML = "Better Luck Next Time!"
        spinButtonElement.disabled = true
    }
  });
