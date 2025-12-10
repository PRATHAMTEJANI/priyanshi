const carousel = document.querySelector('.carousel');
const grid = document.querySelector('.grid');
const prev = document.querySelector('.prev');
const next = document.querySelector('.next');
const imgUpload = document.getElementById('imgUpload');
const fireworksContainer = document.getElementById('fireworks-container');
const themeSwitcher = document.getElementById('themeSwitcher');
const resetBtn = document.getElementById('resetBtn');

let cards = [];
let currentIndex = 0;

// Update carousel
function updateCarousel(triggerFireworks=false){
    cards.forEach((card,i)=>{
        card.className='card';
        let diff = (i - currentIndex + cards.length) % cards.length;
        if(diff===0) card.classList.add('center');
    });
    if(triggerFireworks) launchFireworks();
}

// Prev/Next
prev.addEventListener('click',()=>{ if(!cards.length) return; currentIndex=(currentIndex-1+cards.length)%cards.length; updateCarousel(true); });
next.addEventListener('click',()=>{ if(!cards.length) return; currentIndex=(currentIndex+1)%cards.length; updateCarousel(true); });

// Image upload
imgUpload.addEventListener('change',(e)=>{
    const files = Array.from(e.target.files);
    files.forEach(file=>{
        const url = URL.createObjectURL(file);
        // Carousel
        const card = document.createElement('div'); card.className='card';
        const img = document.createElement('img'); img.src=url; card.appendChild(img);
        carousel.appendChild(card); cards.push(card);
        // Gallery
        const gImg = document.createElement('img'); gImg.src=url; grid.appendChild(gImg);
    });
    updateCarousel();
});

// Fireworks
function launchFireworks(){
    for(let i=0;i<30;i++){
        const firework=document.createElement('div');
        firework.className='firework';
        firework.style.left=Math.random()*100+'%';
        firework.style.background=`hsl(${Math.random()*360},100%,70%)`;
        fireworksContainer.appendChild(firework);
        firework.addEventListener('animationend',()=>{ firework.remove(); });
    }
}

// Theme switch
themeSwitcher.addEventListener('change', e=>{
    const theme=e.target.value;
    if(theme==='white'){ document.body.style.setProperty('--bg','linear-gradient(145deg, #fff,#f2f2f4)'); document.body.style.setProperty('--text','#111'); }
    else if(theme==='dark'){ document.body.style.setProperty('--bg','linear-gradient(145deg,#111,#222)'); document.body.style.setProperty('--text','#fff'); }
    else if(theme==='gray'){ document.body.style.setProperty('--bg','linear-gradient(145deg,#2f2f33,#1d1d20)'); document.body.style.setProperty('--text','#eef0f2'); }
});

// Reset
resetBtn.addEventListener('click',()=> location.reload());
