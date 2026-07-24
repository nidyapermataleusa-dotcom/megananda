const images = [

    "nanda(1).jpeg",
    "nanda(2).jpeg",
    "nanda(3).jpeg",
    "nanda(4).jpeg",
    "nanda(5).jpeg",
    "nanda(6).jpeg",
    "nanda(7).jpeg"
];

const texts = [

    "Stay With Me ❤️",
    "sayangkuu cintakuu",
    "duniakuuu",
    "Only You",
    "Forever",
    "Always Together",
    "You Mean Everything",
    "Love youuu",
    "miss youu so much sayangkuuu",
    "My greatest blessing",
    
    "My Happiness",
    "You Are My Home",


];

setTimeout(() => {

    document.getElementById("loading").style.display = "none";

    document.getElementById("scene").style.display = "block";

    startAnimation();

}, 3000);

function random(min,max){

    return Math.random()*(max-min)+min;

}

function createPhoto(){

    let img=document.createElement("img");

    img.src=images[Math.floor(Math.random()*images.length)];

    img.className="photo";

    img.style.left=random(0,85)+"vw";

    img.style.width=random(120,240)+"px";

    img.style.animationDuration=random(10,20)+"s";

    document.getElementById("photos").appendChild(img);

    setTimeout(()=>{

        img.remove();

    },22000);

}

function createText(){

    let txt=document.createElement("div");

    txt.className="text";

    txt.innerHTML=texts[Math.floor(Math.random()*texts.length)];

    txt.style.left=random(5,90)+"vw";

    txt.style.fontSize=random(18,36)+"px";

    txt.style.animationDuration=random(6,12)+"s";

    document.getElementById("texts").appendChild(txt);

    setTimeout(()=>{

        txt.remove();

    },12000);

}

function startAnimation(){

    setInterval(createPhoto,700);

    setInterval(createText,900);

}
