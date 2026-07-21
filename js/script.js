document.addEventListener("DOMContentLoaded", () => {
    // Prepare elements
    const loaderContainer = document.getElementById('loader-container');
    const loaderBar = document.getElementById('loader-bar');
    
    const introSection = document.getElementById('intro-section');
    const logoWrapper = document.getElementById('logo-wrapper');
    const verArteBtn = document.getElementById('ver-arte-btn');
    
    const gallerySection = document.getElementById('gallery-section');
    const mainVideo = document.getElementById('main-video');
    const controls = document.querySelector('.controls');

    // Make intro section visible (but elements inside are handled by GSAP)
    gsap.set(introSection, { autoAlpha: 1 });

    // GSAP Timeline
    const tl = gsap.timeline();

    // 2. Loading Animation (0 to 2 seconds)
    tl.to(loaderBar, {
        width: "100%",
        duration: 2,
        ease: "power2.inOut"
    })
    .to(loaderContainer, {
        autoAlpha: 0,
        duration: 0.5,
        ease: "power1.inOut"
    }, "+=0.1");

    // 3. Logo Animation (Revealing left to right like a signature)
    // We use clip-path polygon to reveal the SVG
    tl.fromTo(logoWrapper.querySelector('svg'), 
        { clipPath: "polygon(0% 0%, 0% 0%, 0% 100%, 0% 100%)" },
        { 
            clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)", 
            duration: 2.5, 
            ease: "power2.inOut" 
        }
    );

    // 4. Show "VER ARTE" button with glass effect
    tl.to(verArteBtn, {
        autoAlpha: 1,
        y: 0,
        duration: 1,
        ease: "back.out(1.7)"
    }, "+=0.2"); // slight pause after signature finishes

    // 5. Button Click Interaction -> Go to Gallery
    verArteBtn.addEventListener('click', () => {
        const transitionTl = gsap.timeline();

        // Fade out Intro
        transitionTl.to(introSection, {
            autoAlpha: 0,
            scale: 1.05, // subtle zoom out
            duration: 0.8,
            ease: "power2.inOut"
        });

        // Play video and fade in Gallery
        transitionTl.call(() => {
            mainVideo.play().catch(e => console.log("Video autoplay prevented:", e));
        });

        transitionTl.to(gallerySection, {
            autoAlpha: 1,
            duration: 1,
            ease: "power2.inOut"
        }, "-=0.4");

        // Fade in controls
        transitionTl.to(controls, {
            autoAlpha: 1,
            y: -20,
            duration: 0.8,
            ease: "power2.out"
        }, "-=0.2");
    });
});
