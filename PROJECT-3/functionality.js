// const clock = document.querySelector('#clock')
// document.getElementById('clock') this also correct

setInterval(function(){
let date= new Date()
// console.log(date.toLocaleTimeString());
clock.innerHTML = date.toLocaleTimeString()
}, 1000)   //repaet the function after a fixed interval  1000ms



