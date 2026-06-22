function welcome(){
    alert("Welcome to NSTVIBES's website")
}
function ChangeText(){
    document.getElementById("status").innerHTML = "Welcome  to NSTVIBES's website";
}
function Amapiano(){
    document.getElementById("status").innerHTML = "Amapiano Vibes"
}
function Dancehall(){
    document.getElementById("status").innerHTML = "Dancehsll Madness"
}
function Afrobeats(){
    document.getElementById("status").innerHTML = "Afrobeats Energy"
}
function submitform(){
    let name =
    document.getElementById("name").Value

    document.getElementById("message").innerHTML = "Thank you " + name + ", NST VIBES will contact you soon!";
}