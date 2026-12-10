const box1 = document.querySelector("#box1")
const box2 = document.querySelector("#box2")
const box3 = document.querySelector("#box3")

box1.addEventListener("click", () => {
    console.log("Box 1 clicked")
},true)

box2.addEventListener("click", (event) => {
    console.log(event.target);
    console.log(event.currentTarget)
},true)

box3.addEventListener("click", ()=> {
    console.log("Box 3 clicked")
    

},true)

