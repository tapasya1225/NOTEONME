function addEvent(){

let text=document.getElementById("eventText").value
let date=document.getElementById("eventDate").value
let time=document.getElementById("eventTime").value

let li=document.createElement("li")

li.innerText=text+" - "+date+" "+time

document.getElementById("events").appendChild(li)

}