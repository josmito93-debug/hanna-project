document.addEventListener("DOMContentLoaded", () => {
    // Prepare elements
    const loaderContainer = document.getElementById('loader-container');
    const loaderVideo = document.getElementById('loader-video');
    
    const introSection = document.getElementById('intro-section');
    const logoWrapper = document.getElementById('logo-wrapper');
    const verArteBtn = document.getElementById('ver-arte-btn');
    
    const gallerySection = document.getElementById('gallery-section');
    const mainVideo = document.getElementById('main-video');
    const controls = document.querySelector('.controls');

    // Make intro section visible (but elements inside are handled by GSAP)
    gsap.set(introSection, { autoAlpha: 1 });

    // GSAP Timeline for intro
    const tl = gsap.timeline({ paused: true });

    // Transition out of loader
    tl.to(loaderContainer, {
        autoAlpha: 0,
        duration: 0.8,
        ease: "power2.inOut"
    })
    // Logo Animation (Revealing left to right like a signature)
    .fromTo(logoWrapper.querySelector('svg'), 
        { clipPath: "polygon(0% 0%, 0% 0%, 0% 100%, 0% 100%)" },
        { 
            clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)", 
            duration: 2.5, 
            ease: "power2.inOut" 
        }, "-=0.2"
    )
    // Show "VER ARTE" button with glass effect
    .to(verArteBtn, {
        autoAlpha: 1,
        y: 0,
        duration: 1,
        ease: "back.out(1.7)"
    }, "+=0.2");

    // Play intro timeline when the video loader ends
    if (loaderVideo) {
        // Fallback in case 'ended' doesn't fire due to autoplay policies
        let isStarted = false;
        
        loaderVideo.play().catch(() => {
            // If autoplay fails, just skip loader
            tl.play();
            isStarted = true;
        });

        loaderVideo.addEventListener('ended', () => {
            if (!isStarted) {
                isStarted = true;
                tl.play();
            }
        });

        // Failsafe: if video is 5 seconds long, start anyway after 5.5s
        setTimeout(() => {
            if (!isStarted) {
                isStarted = true;
                tl.play();
            }
        }, 5500);
    } else {
        tl.play();
    }

    // Button Click Interaction -> Go to Gallery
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
