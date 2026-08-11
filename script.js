
/* ==========================================
   BRAILLESCRIPTION - ADVANCED JAVASCRIPT
   ========================================== */

// Wait for page to load
document.addEventListener("DOMContentLoaded", () => {

    initializeNavbar();
    initializeScrollReveal();
    initializeCardEffects();
    initializeButtonRipples();
    initializeFloatingParticles();
    initializePageAnimations();
    initializeLocalStorageData();

});

/* ==========================================
   NAVBAR SCROLL EFFECT
   ========================================== */

function initializeNavbar(){

    const navbar = document.querySelector(".navbar");

    window.addEventListener("scroll", () => {

        if(window.scrollY > 50){

            navbar.style.background = "rgba(7,22,43,.95)";
            navbar.style.backdropFilter = "blur(20px)";
            navbar.style.boxShadow = "0 10px 30px rgba(7,22,43,.15)";

        }else{

            navbar.style.background = "rgba(7,22,43,.85)";
            navbar.style.backdropFilter = "blur(16px)";
            navbar.style.boxShadow = "none";

        }

    });

}

/* ==========================================
   SCROLL REVEAL ANIMATION
   ========================================== */

function initializeScrollReveal(){

    const revealElements = document.querySelectorAll(
        ".interface-card, .stat-card, .floating-card, .cta-box"
    );

    const observer = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if(entry.isIntersecting){

                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";

            }

        });

    },{
        threshold:0.15
    });

    revealElements.forEach((element,index) => {

        element.style.opacity = "0";
        element.style.transform = "translateY(40px)";
        element.style.transition = `all .8s ease ${index * 0.1}s`;

        observer.observe(element);

    });

}

/* ==========================================
   3D CARD TILT EFFECT
   ========================================== */

function initializeCardEffects(){

    const cards = document.querySelectorAll(
        ".interface-card, .stat-card, .floating-card"
    );

    cards.forEach(card => {

        card.addEventListener("mousemove", (e) => {

            const rect = card.getBoundingClientRect();

            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = (y - centerY) / 15;
            const rotateY = (centerX - x) / 15;

            card.style.transform = `
                perspective(1000px)
                rotateX(${rotateX}deg)
                rotateY(${rotateY}deg)
                translateY(-8px)
                scale(1.02)
            `;

        });

        card.addEventListener("mouseleave", () => {

            card.style.transform = "perspective(1000px) rotateX(0) rotateY(0) translateY(0) scale(1)";

        });

    });

}

/* ==========================================
   BUTTON RIPPLE EFFECT
   ========================================== */

function initializeButtonRipples(){

    const buttons = document.querySelectorAll(".btn");

    buttons.forEach(button => {

        button.addEventListener("click", function(e){

            const ripple = document.createElement("span");

            const rect = this.getBoundingClientRect();

            const size = Math.max(rect.width, rect.height);

            ripple.style.width = ripple.style.height = size + "px";

            ripple.style.left = (e.clientX - rect.left - size / 2) + "px";
            ripple.style.top = (e.clientY - rect.top - size / 2) + "px";

            ripple.classList.add("ripple-effect");

            this.appendChild(ripple);

            setTimeout(() => {

                ripple.remove();

            },600);

        });

    });

}

/* ==========================================
   FLOATING PARTICLES
   ========================================== */

function initializeFloatingParticles(){

    const particleContainer = document.querySelector(".bg-animation");

    if(!particleContainer) return;

    for(let i = 0; i < 15; i++){

        const particle = document.createElement("div");

        particle.style.position = "absolute";
        particle.style.width = particle.style.height =
            Math.random() * 6 + 3 + "px";

        particle.style.background = "rgba(20,121,255,.15)";
        particle.style.borderRadius = "50%";

        particle.style.left = Math.random() * 100 + "%";
        particle.style.top = Math.random() * 100 + "%";

        particle.style.animation = `
            floatParticle ${Math.random() * 10 + 8}s linear infinite
        `;

        particleContainer.appendChild(particle);

    }

    // Add particle animation dynamically
    const style = document.createElement("style");

    style.innerHTML = `
        @keyframes floatParticle{
            0%{
                transform:translateY(0) translateX(0);
                opacity:0;
            }
            10%{
                opacity:1;
            }
            90%{
                opacity:1;
            }
            100%{
                transform:translateY(-120px) translateX(30px);
                opacity:0;
            }
        }

        .ripple-effect{
            position:absolute;
            border-radius:50%;
            background:rgba(255,255,255,.4);
            transform:scale(0);
            animation:ripple .6s linear;
            pointer-events:none;
        }

        @keyframes ripple{
            to{
                transform:scale(4);
                opacity:0;
            }
        }

        .btn{
            position:relative;
            overflow:hidden;
        }
    `;

    document.head.appendChild(style);

}

/* ==========================================
   PAGE LOAD ANIMATIONS
   ========================================== */

function initializePageAnimations(){

    const hero = document.querySelector(".hero-content");

    if(hero){

        hero.style.opacity = "0";
        hero.style.transform = "translateY(30px)";

        setTimeout(() => {

            hero.style.transition = "all 1s ease";
            hero.style.opacity = "1";
            hero.style.transform = "translateY(0)";

        },200);

    }

}

/* ==========================================
   LOCAL STORAGE FOR FUTURE ADMIN PANEL
   ========================================== */

function initializeLocalStorageData(){

    // Default innovation title
    if(!localStorage.getItem("innovationTitle")){

        localStorage.setItem(
            "innovationTitle",
            "BRAILLESCRIPTION — An Intelligent Design for Independent Living"
        );

    }

    // Default innovation description
    if(!localStorage.getItem("innovationDescription")){

        localStorage.setItem(
            "innovationDescription",
            "Braillescription is a tactile medication-labeling accessibility aid designed to communicate selected medication timing, dosage, and meal-related instructions in a simple tactile format."
        );

    }

}

/* ==========================================
   ADMIN SAVE FUNCTIONS (Future Use)
   ========================================== */

function saveInnovationTitle(){

    const input = document.getElementById("innovationTitle");

    if(input){

        localStorage.setItem("innovationTitle", input.value);

        showNotification("Innovation title updated successfully!");

    }

}

function saveInnovationDescription(){

    const textarea = document.getElementById("innovationDescription");

    if(textarea){

        localStorage.setItem("innovationDescription", textarea.value);

        showNotification("Innovation description updated successfully!");

    }

}

/* ==========================================
   BEAUTIFUL NOTIFICATION SYSTEM
   ========================================== */

function showNotification(message){

    const notification = document.createElement("div");

    notification.innerHTML = `
        <div style="
            position:fixed;
            top:20px;
            right:20px;
            background:linear-gradient(135deg,#12C48B,#1DE0A3);
            color:white;
            padding:1rem 1.5rem;
            border-radius:14px;
            box-shadow:0 15px 40px rgba(18,196,139,.25);
            z-index:9999;
            font-weight:600;
            animation:slideIn .4s ease;
        ">
            ${message}
        </div>
    `;

    document.body.appendChild(notification);

    // Add animation
    const style = document.createElement("style");

    style.innerHTML = `
        @keyframes slideIn{
            from{
                opacity:0;
                transform:translateX(100%);
            }
            to{
                opacity:1;
                transform:translateX(0);
            }
        }
    `;

    document.head.appendChild(style);

    setTimeout(() => {

        notification.style.opacity = "0";
        notification.style.transform = "translateX(100%)";

        setTimeout(() => {

            notification.remove();

        },400);

    },3000);

}

/* ==========================================
   ACTIVE NAVIGATION HIGHLIGHT
   ========================================== */

(function setActiveNavigation(){

    const currentPage = window.location.pathname.split("/").pop();

    const links = document.querySelectorAll(".nav-links a");

    links.forEach(link => {

        const href = link.getAttribute("href");

        if(href === currentPage || (currentPage === "" && href === "index.html")){

            link.classList.add("active");

        }else{

            link.classList.remove("active");

        }

    });

})();

/* ==========================================
   SMOOTH HOVER SOUNDLESS FEEDBACK
   ========================================== */

document.querySelectorAll(".interface-card, .btn, .stat-card").forEach(element => {

    element.addEventListener("mouseenter", () => {

        element.style.willChange = "transform";

    });

    element.addEventListener("mouseleave", () => {

        element.style.willChange = "auto";

    });

});

/* ==========================================
   RESPONSIVE MOBILE MENU SUPPORT
   ========================================== */

function toggleMobileMenu(){

    const nav = document.querySelector(".nav-links");

    nav.classList.toggle("show-mobile");

}

