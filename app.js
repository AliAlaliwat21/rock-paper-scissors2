/*-------------------------------- Constants --------------------------------*/
const choiceArr = ['rock' , 'paper' , 'scissors']
/*-------------------------------- Variables --------------------------------*/
let userChoice = ""
let computerChoice = ""
let winner = ""
/*------------------------ Cached Element References ------------------------*/
const choicess = document.querySelector('#choice')
const rock = document.querySelector('#rock')
const paper = document.querySelector('#paper')
const scissors = document.querySelector('#scissors')
const reset = document.querySelector('#Reset')
const resultdisp = document.querySelector('#results')
/*----------------------------- Event Listeners -----------------------------*/
choicess.addEventListener('click', function(event){ 
//      if (userChoice == computerChoice){
//     winner = 'no one'
//  }

//wins 
    
    if (userChoice === computerChoice){
        winner = 'both' // tie
    } else if (userChoice === 'rock' && computerChoice === 'scissors' || userChoice === 'paper' && computerChoice === 'rock' || userChoice === 'scissors' && computerChoice === 'paper') {
        winner = 'You!' // user
    } else {
        winner = 'Computer'
    }

    event.target.setAttribute('disabled', 'disabled')
    userChoice = event.target.id

    let randomIndex = Math.floor(Math.random() * 3)
computerChoice = choiceArr[randomIndex]
//decide winner here is ties

//if user === rock && computer ==scissors; user wins
//if user ===paper && computer ===rock; user wins
//if user ===scissors && computer ===paper; user wins

//else user wins
resultdisp.textContent = `Computer chose: ${computerChoice}. You chose ${userChoice}. Winner is ${winner}. Loser is obliterated` 
console.log(computerChoice)
    console.log("UserChoice: ", userChoice)
})
reset.addEventListener('click', function(){
    console.log('reset')
    paper.removeAttribute('disabled')
    rock.removeAttribute('disabled')
    scissors.removeAttribute('disabled')
    resultdisp.textContent=""
})
/*-------------------------------- Functions --------------------------------*/