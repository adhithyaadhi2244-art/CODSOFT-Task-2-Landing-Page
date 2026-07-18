/* ==========================================
   SMOOTH SCROLL
========================================== */

document.querySelectorAll('nav a').forEach(link => {

    link.addEventListener('click', function(e){

        if(this.getAttribute('href').startsWith('#')){

            e.preventDefault();

            document.querySelector(this.getAttribute('href')).scrollIntoView({

                behavior:'smooth'

            });

        }

    });

});


/* ==========================================
   STICKY HEADER EFFECT
========================================== */

const header = document.querySelector("header");

window.addEventListener("scroll",()=>{

    if(window.scrollY > 60){

        header.style.background="rgba(5,8,22,.97)";
        header.style.boxShadow="0 0 20px rgba(0,191,255,.25)";

    }

    else{

        header.style.background="rgba(5,8,22,.92)";
        header.style.boxShadow="none";

    }

});


/* ==========================================
   ACTIVE NAVBAR
========================================== */

const sections=document.querySelectorAll("section");
const navLinks=document.querySelectorAll("nav a");

window.addEventListener("scroll",()=>{

    let current="";

    sections.forEach(section=>{

        const top=section.offsetTop-120;

        const height=section.clientHeight;

        if(pageYOffset>=top){

            current=section.getAttribute("id");

        }

    });

    navLinks.forEach(link=>{

        link.classList.remove("active");

        if(link.getAttribute("href")=="#"+current){

            link.classList.add("active");

        }

    });

});


/* ==========================================
   SCROLL REVEAL
========================================== */

const observer=new IntersectionObserver((entries)=>{

    entries.forEach((entry)=>{

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

},{
    threshold:0.2
});

document.querySelectorAll(
".feature-card,.service-card,.portfolio-card,.testimonial-card,.stat-box,.contact-form,.contact-info,.brand"
).forEach((el)=>{

    el.classList.add("hidden");

    observer.observe(el);

});


/* ==========================================
   COUNTER ANIMATION
========================================== */

const counters=document.querySelectorAll(".stat-box h2");

const speed=120;

counters.forEach(counter=>{

    const update=()=>{

        const target=Number(counter.innerText.replace("+",""));

        const count=Number(counter.innerText.replace("+",""));

        if(count<target){

            counter.innerText=Math.ceil(count+target/speed)+"+";

            setTimeout(update,20);

        }

    }

    update();

});


/* ==========================================
   HERO BUTTON EFFECT
========================================== */

document.querySelectorAll(".btn1,.btn2,.nav-btn,.cta-btn").forEach(btn=>{

    btn.addEventListener("mouseenter",()=>{

        btn.style.transform="translateY(-5px)";

    });

    btn.addEventListener("mouseleave",()=>{

        btn.style.transform="translateY(0px)";

    });

});