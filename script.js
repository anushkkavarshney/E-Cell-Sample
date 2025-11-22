// Full JS content that I provided earlier (unchanged loader logic)
function setValues() {
    gsap.set("#nav a", { y: "-100%", opacity: 0 });
    gsap.set("#home span .child", { y: "100%" });
    gsap.set("#home .row img", { opacity: 0 });
}
function revealToSpan() {
    document.querySelectorAll(".reveal")
        .forEach(function (elem) {
            var parent = document.createElement("span");
            var child = document.createElement("span");

            parent.classList.add("parent");
            child.classList.add("child");

            // child.style.cssText = elem.style.cssText;
            child.innerHTML = elem.innerHTML;
            parent.appendChild(child);

            elem.innerHTML = "";
            elem.appendChild(parent);
        })
}
function loaderAnimation() {
    var tl = gsap.timeline();

    tl
        .to(".hide", {
            opacity: 1,
            duration: 0.1,
            delay: 0.1,
            ease: "power2.inOut"
        })
        .from(".child span", {
            x: "150px",
            stagger: .2,
            duration: 1.5,
            // delay: 1,
            ease: Power3.easeInOut
        })
        .to(".parent .child", {
            y: "-100%",
            duration: .5,
            // delay: 1,
            ease: Circ.easeInOut
        })
        // .from("#font-change",{
        //     // opacity: 0,
        //     delay:0.5
        // })
        // .to("#font-change",{
        //     opacity:1,
        //     delay:0.5
        // })

        .to("#loader", {
            height: 0,
            duration: 1,
            ease: Circ.easeInOut
        })
        .to("#green", {
            height: "100%",
            duration: 2,
            delay: -2,
            top: 0,
            ease: Circ.easeInOut
        })
        .to("#green", {
            height: "0%",
            duration: 1,
            delay: -.7,
            // top:0,
            ease: Circ.easeInOut,
            // onComplete: function(){
            //   animateHomepage();
            // } 
        })

}
document.getElementById('year').textContent = new Date().getFullYear();

    // Drawer logic
    const drawer = document.getElementById('drawer');
    const menuBtn = document.getElementById('menuBtn');
    const closeDrawer = document.getElementById('closeDrawer');

    function openDrawer(){
      drawer.classList.add('active');
      menuBtn.setAttribute('aria-expanded', 'true');
      drawer.setAttribute('aria-hidden','false');
    }
    function hideDrawer(){
      drawer.classList.remove('active');
      menuBtn.setAttribute('aria-expanded', 'false');
      drawer.setAttribute('aria-hidden','true');
    }

    menuBtn.addEventListener('click', openDrawer);
    closeDrawer.addEventListener('click', hideDrawer);
    drawer.addEventListener('click', (e)=>{ if(e.target === drawer) hideDrawer(); });

    // Smooth scroll for in-page links (desktop nav & drawer)
    document.querySelectorAll('a[href^="#"]').forEach(a => {
      a.addEventListener('click', (e)=>{
        const id = a.getAttribute('href');
        if(id.length > 1){
          e.preventDefault(); hideDrawer();
          document.querySelector(id)?.scrollIntoView({behavior:'smooth', block:'start'});
        }
      })
    })

    // Apply Now → Google Form (replace with your live form link)
    const formURL = "https://docs.google.com/forms/d/e/1FAIpQLSfHy1giYR_NxI9f9oWHrUkJ43KoZj_oQaZaX-LTN3iovimyNw/viewform";
    document.getElementById('applyBtn').addEventListener('click', (e)=>{
      e.preventDefault(); window.open(formURL, '_blank');
    });

    
window.addEventListener("load", () => {
    revealToSpan();
    setValues();
    loaderAnimation();
    // hamburger();
    // animateSvgPaths();
    //   animateHomepage();
    // animateSvg();
    //   locoInitialize();
    //   cardShow();
    // scrollTrigger();
});
