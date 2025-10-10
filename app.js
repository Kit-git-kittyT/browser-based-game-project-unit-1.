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


const scoreElement = document.getElementById("value")
let score = 0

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
    matchingPairs(diceValueArray)
    })

    const pairs = matchingPairs(diceValueArray);
    const triples = matchingTriple(diceValueArray);
    const fours = matchingFour(diceValueArray);
    const yathzee = matchingYathzee(diceValueArray);

    if (yathzee.length > 0) {
        score += 6;
        scoreElement.innerHTML = score
        console.log(`Found a yathzee. +${score} points!`);
    } else if (fours.length > 0) {
        score += 4;
        scoreElement.innerHTML = score
        console.log(`Found a four. +${score} points!`);
    } else if (triples.length > 0 && pairs.length > 1) {
        score += 3;
        scoreElement.innerHTML = score
        console.log(`Found a triple and a pair. +${score} points!`);
    } else if (triples.length > 0) {
        score += 1;
        scoreElement.innerHTML = score
        console.log(`Found a triple. +${score} points!`);
    } else if (pairs.length > 1) {
        // 2 points for every matching pair
        const pointsEarned = pairs.length * 1;
        score += pointsEarned;
        scoreElement.innerHTML = score
        console.log(`Found ${pairs.length} matching pair(s). +${pointsEarned} points!`);
    } else if (pairs.length ===1) {
        const newSpin = pairs.length ;
        numberOfSpins ++ 
        numberOfSpinsElement.innerHTML = spin
        console.log(`Extra ${pairs.length} spin +${newSpin} spin`)
    } else {
        console.log('No matching this roll.');
    }

};

function matchingPairs(diceValueArray) {
    const counts = diceValueArray.reduce((acc, item) => {
        acc[item] = (acc[item] || 0) + 1
        return acc
    }, {})
    return Object.keys(counts).filter(key => counts[key] >= 2).map(Number)
}

function matchingTriple(diceValueArray) {
    const counts = diceValueArray.reduce((acc, item) => {
        acc[item] = (acc[item] || 0) + 1
        return acc
    }, {})
    return Object.keys(counts).filter(key => counts[key] >= 3).map(Number)
}

function matchingFour(diceValueArray) {
    const counts = diceValueArray.reduce((acc, item) => {
        acc[item] = (acc[item] || 0) + 1
        return acc
    }, {})
    return Object.keys(counts).filter(key => counts[key] >= 4).map(Number)
}

function matchingYathzee(diceValueArray) {
    const counts = diceValueArray.reduce((acc, item) => {
        acc[item] = (acc[item] || 0) + 1
        return acc
    }, {})
    return Object.keys(counts).filter(key => counts[key] >= 5).map(Number)
}

//EventListeners
spinButtonElement.addEventListener('click', () => {
    rollDice()
        numberOfSpinsElement.innerHTML = numberOfSpins
    if (numberOfSpins === 0 && score < 21){
        zeroNumbersElement.innerHTML = "Better Luck Next Time!"
        spinButtonElement.disabled = true}
    else if(numberOfSpins === 0 && score > 21) {
        zeroNumbersElement.innerHTML = "You are onto a lucky charm today" 
        spinButtonElement.disabled = true}
    else if( score === 21)
    zeroNumbersElement.innerHTML = "Behind the vale of tears, from the intuitive recognition, in plentitude and abundunce the thyself longs to meet the truth these symbols represent";
})