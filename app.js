const sayac = document.getElementById("sayac")
const start = document.getElementById("start")
const stop = document.getElementById("stop")
const reset = document.getElementById("reset")

let toplamSaniye = 0;
let zamanlayici = null;

function ikiHane (sayi) {
    return String(sayi).padStart(2,"0")
}

function ekraniGuncelle() {
    const saat = Math.floor(toplamSaniye/3600)
    const dakika = Math.floor((toplamSaniye % 3600) / 60)
    const saniye = toplamSaniye % 60 

    sayac.textContent = `${ikiHane(saat)}.${ikiHane(dakika)}.${ikiHane(saniye)}`
}

start.addEventListener("click", () =>{
    if(zamanlayici !== null) return 

    zamanlayici = setInterval(() => {
        toplamSaniye++
        ekraniGuncelle()
    }, 1000);
})

stop.addEventListener("click", ()=>{
    clearInterval(zamanlayici)
    zamanlayici = null
})

reset.addEventListener("click",()=>{
    clearInterval(zamanlayici)
    zamanlayici= null
    toplamSaniye=0
    ekraniGuncelle()
})
