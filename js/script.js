document.addEventListener("DOMContentLoaded", () => {
    // Prepare elements
    const loadingOverlay = document.getElementById('loading-overlay');
    const loadingBar = document.getElementById('loading-bar');
    
    const introVideoContainer = document.getElementById('intro-video-container');
    const introVideo = document.getElementById('intro-video');
    
    const introSection = document.getElementById('intro-section');
    const logoWrapper = document.getElementById('logo-wrapper');
    const verArteBtn = document.getElementById('ver-arte-btn');
    
    const gallerySection = document.getElementById('gallery-section');
    const mainVideo = document.getElementById('main-video');
    const controls = document.querySelector('.controls');

    // Make intro section visible (but elements inside are handled by GSAP)
    gsap.set(introSection, { autoAlpha: 1 });

    // Loading sequence
    const loadTl = gsap.timeline();
    
    // Simulate loading progress
    loadTl.to(loadingBar, {
        width: "100%",
        duration: 2.5, // Loading time
        ease: "power2.inOut"
    })
    .to(loadingOverlay, {
        autoAlpha: 0,
        duration: 0.8,
        ease: "power2.inOut"
    }, "+=0.2")
    .call(() => {
        // Once loader is hidden, play the background video
        introVideo.play().catch(e => console.log("Intro video play prevented:", e));
        
        // Start the logo and button animations slightly after the video starts
        gsap.timeline()
            .fromTo(logoWrapper.querySelector('svg'), 
                { clipPath: "polygon(0% 0%, 0% 0%, 0% 100%, 0% 100%)" },
                { 
                    clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)", 
                    duration: 1.3, 
                    ease: "power2.inOut" 
                }, "+=4" // Wait exactly 4 seconds after video starts to reveal logo
            )
            .to(verArteBtn, {
                autoAlpha: 1,
                y: 0,
                duration: 1,
                ease: "power2.out"
            }, "-=0.3"); // Show button right after logo finishes
    });

    // Button Click Interaction -> Go to Gallery
    verArteBtn.addEventListener('click', () => {
        const transitionTl = gsap.timeline();

        // Fade out Intro Section AND the background intro video
        transitionTl.to([introSection, introVideoContainer], {
            autoAlpha: 0,
            scale: 1.05,
            duration: 0.8,
            ease: "power2.inOut"
        });

        // Animate the logo to the top center!
        transitionTl.to(document.getElementById('persistent-logo'), {
            top: "8%",
            scale: 0.35,
            duration: 1,
            ease: "power2.inOut"
        }, "<"); // The "<" makes it start at the same time as the fade out

        // Play main video and fade in Gallery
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
