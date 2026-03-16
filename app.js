let form = document.getElementById("teamForm")
let counter = document.getElementById("teams")

let teams = JSON.parse(localStorage.getItem("teams")) || []

counter.innerText = teams.length

form.addEventListener("submit", function(e){

e.preventDefault()

if(teams.length >= 16){

alert("Tournament is full (16 teams only)")
return

}

let team = {

name: document.getElementById("teamName").value,
leader: document.getElementById("leaderName").value,
whatsapp: document.getElementById("whatsapp").value,

players: [

document.getElementById("p1").value + " (" + document.getElementById("p1id").value + ")",
document.getElementById("p2").value + " (" + document.getElementById("p2id").value + ")",
document.getElementById("p3").value + " (" + document.getElementById("p3id").value + ")",
document.getElementById("p4").value + " (" + document.getElementById("p4id").value + ")"

]

}

teams.push(team)

localStorage.setItem("teams", JSON.stringify(teams))

counter.innerText = teams.length

form.reset()

alert("Team Registered Successfully")

})

function openRound(){

let teams = JSON.parse(localStorage.getItem("teams")) || []

if(teams.length < 16){

alert("Knockout stage will open when 16 teams register")
return

}

window.location.href="round16.html"

}