// ===============================
// CLAVE
// ===============================

function verificar() {

    const clave = document.getElementById("clave").value;

    if (clave === "Jim") {

        document.getElementById("login").style.display = "none";

        document.getElementById("contenido").style.display = "block";

        const musica = document.getElementById("musica");

        musica.volume = 1;

        musica.currentTime = 0;

        musica.play().catch(() => {
            console.log("El navegador bloqueó la reproducción automática.");
        });

        iniciarConfeti();

        aparecerFotos();

    } else {

        document.getElementById("error").innerHTML =
        "❌ Clave incorrecta.";

    }

}

// ===============================
// CONFETI
// ===============================

const canvas = document.getElementById("confetti");

const ctx = canvas.getContext("2d");

function resize(){

    canvas.width = window.innerWidth;

    canvas.height = window.innerHeight;

}

resize();

window.addEventListener("resize",resize);

let confeti=[];

function iniciarConfeti(){

    confeti=[];

    for(let i=0;i<250;i++){

        confeti.push({

            x:Math.random()*canvas.width,

            y:Math.random()*-canvas.height,

            w:5+Math.random()*5,

            h:10+Math.random()*10,

            v:2+Math.random()*5,

            color:[
                "#FFD700",
                "#FFFFFF",
                "#00BFFF",
                "#0057B8",
                "#FF4D4D"
            ][Math.floor(Math.random()*5)]

        });

    }

    animar();

}

function animar(){

    ctx.clearRect(0,0,canvas.width,canvas.height);

    confeti.forEach(c=>{

        ctx.fillStyle=c.color;

        ctx.fillRect(c.x,c.y,c.w,c.h);

        c.y+=c.v;

        if(c.y>canvas.height){

            c.y=-20;

            c.x=Math.random()*canvas.width;

        }

    });

    requestAnimationFrame(animar);

}

// ===============================
// FOTOS
// ===============================

function aparecerFotos(){

    const fotos=document.querySelectorAll(".foto");

    fotos.forEach((foto,i)=>{

        foto.style.opacity="0";

        foto.style.transform+=" scale(.5)";

        setTimeout(()=>{

            foto.style.transition=".8s";

            foto.style.opacity="1";

        },i*300);

    });

}

// ===============================
// EFECTO FIGURITA
// ===============================

const figurita=document.querySelector(".figurita");

if(figurita){

figurita.addEventListener("mousemove",(e)=>{

const rect=figurita.getBoundingClientRect();

const x=e.clientX-rect.left;

const y=e.clientY-rect.top;

const rotY=((x/rect.width)-0.5)*25;

const rotX=((y/rect.height)-0.5)*-25;

figurita.style.transform=

`rotateY(${rotY}deg)
 rotateX(${rotX}deg)
 scale(1.05)`;

});

figurita.addEventListener("mouseleave",()=>{

figurita.style.transform="rotateY(0deg) rotateX(0deg)";

});

}