let homeScore = 0
let guestScore = 0

document.getElementById("home").textContent = homeScore
document.getElementById("guest").textContent = guestScore

let newHScore = document.getElementById("home")
let newGScore = document.getElementById("guest")

function plusH1() {
    homeScore += 1
    newHScore.textContent = homeScore
}    

function plusH2() {
    homeScore += 2
    newHScore.textContent = homeScore
}

function plusH3() {
    homeScore += 3
    newHScore.textContent = homeScore
}

function plusG1() {
    guestScore += 1
    newGScore.textContent = guestScore
}

function plusG2() {
    guestScore += 2
    newGScore.textContent = guestScore
}

function plusG3() {
    guestScore += 3
    newGScore.textContent = guestScore
}

function newGame() {
    homeScore = 0
    newHScore.textContent = homeScore
    guestScore = 0
    newGScore.textContent = guestScore
}