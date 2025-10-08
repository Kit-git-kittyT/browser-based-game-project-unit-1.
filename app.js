const dice = [
    "./Assets/dice-side-no.1.png", "./Assets/dice-side-no.2.png", "./Assets/dice-side-no.3.png", "./Assets/dice-side-no.4.png", "./Assets/dice-side-no.5.png", "./Assets/dice-side-no.6.png"]
//     {sideNumOne: "Assets/dice-side-no.1.png"},
//     {sideNumTwo, "Assets/dice-side-no.2.png"},
//     {sideNumThree, "Assets/dice-side-no.3.png"},
//     {sideNumFour, "Assets/dice-side-no.4.png"},
//     {sidNumFive, "Assets/dice-side-no.5.png"},
//     {sideNumSix, "Assets/dice-side-no.6.png"}

const radnomOutcome = Math.random()
console.log(Math.floor(dice.length*radnomOutcome)+1);
const roll=Math.floor(dice.length*radnomOutcome)+1;
const rollOne=Math.floor(dice.length*radnomOutcome)+1;
const rollTwo=Math.floor(dice.length*radnomOutcome)+1;
const rollThree=Math.floor(dice.length*radnomOutcome)+1;
const rollFour=Math.floor(dice.length*radnomOutcome)+1;

const fundamental=[roll, rollOne, rollTwo, rollThree, rollFour]

