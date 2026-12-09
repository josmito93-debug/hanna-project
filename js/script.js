document.addEventListener("DOMContentLoaded", () => {
    // Prepare elements
    const loadingOverlay = document.getElementById('loading-overlay');
    const loadingBar = document.getElementById('loading-bar');
    
    const introVideoContainer = document.getElementById('intro-video-container');
    const introVideo = document.getElementById('intro-video');
    
    const introSection = document.getElementById('intro-section');
    const logoWrapper = document.getElementById('logo-wrapper');
    const persistentLogo = document.getElementById('persistent-logo');
    const verArteBtn = document.getElementById('ver-arte-btn');
    const aboutBtn = document.getElementById('about-btn');
    const collectionBtn = document.getElementById('collection-btn');
    const nuevaColeccionBtn = document.getElementById('nueva-coleccion-btn');
    const exhibitionsBtn = document.getElementById('exhibitions-btn');

    // Exhibitions & Milestones Elements
    const exhibitionsSection = document.getElementById('exhibitions-section');
    const closeExhibitionsBtn = document.getElementById('close-exhibitions-btn');

    const gallerySection = document.getElementById('gallery-section');
    let videoA = document.getElementById('main-video-a');
    let videoB = document.getElementById('main-video-b');
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    const galleryCounter = document.getElementById('gallery-counter');
    const controls = document.querySelector('.controls');

    // Static Collection Elements
    const collectionSection = document.getElementById('collection-section');
    const closeCollectionBtn = document.getElementById('close-collection-btn');
    const collectionImage = document.getElementById('collection-image');
    const collectionTitle = document.getElementById('collection-title');
    const collectionDesc = document.getElementById('collection-desc');
    const collectionPriceBox = document.getElementById('collection-price-box');
    const collectionPrice = document.getElementById('collection-price');
    const collectionTag = document.getElementById('collection-tag');
    const collectionCounter = document.getElementById('collection-counter');
    const prevCollectionBtn = document.getElementById('prev-collection-btn');
    const nextCollectionBtn = document.getElementById('next-collection-btn');

    // Mobile Hamburger Elements
    const mobileHamburger = document.getElementById('mobile-hamburger');
    const mobileNavOverlay = document.getElementById('mobile-nav-overlay');
    const mobileNavNewCollection = document.getElementById('mobile-nav-new-collection');
    const mobileNavExhibitions = document.getElementById('mobile-nav-exhibitions');
    const mobileNavImmersive = document.getElementById('mobile-nav-immersive');
    const mobileNavCollection = document.getElementById('mobile-nav-collection');
    const mobileNavAbout = document.getElementById('mobile-nav-about');

    // Gallery Videos Playlist
    const galleryVideos = [
        'cuadros/56afda86-d2be-4d52-a5a1-974e7ebd49f7-2026-07-23.mp4',
        'cuadros/71525d88-9363-40c2-872d-7ec45c2fc2fe-2026-07-25 (1).mp4',
        'cuadros/67f490c7-1ea6-4bb9-b1e7-d1f705eeb26b-2026-07-23.mp4',
        'cuadros/808a53df-100a-475a-b805-b5dfe1fbb77f-2026-07-23.mp4',
        'cuadros/8174f9e3-b155-4f81-add4-b442365847ed-2026-07-25.mp4',
        'cuadros/hanna cuadro.mp4',
        'cuadros/899499a0-e72a-4b97-9811-e11e0e48a076-2026-07-25.mp4',
        'cuadros/9bba0ff6-0748-40e9-a8b6-f96e56b9a227-2026-07-23.mp4',
        'cuadros/bd5e079b-e322-48e0-b0f1-71753e17cb28-2026-07-25 (1).mp4',
        'cuadros/d77d465f-4dfa-4477-b611-9aad93bd761b-2026-07-23 (1).mp4'
    ];
    let currentIndex = 0;
    let isTransitioning = false;

    // New Collection Artworks (from "nueva coleccion" folder)
    const newCollectionArtworks = [
        { src: "nueva coleccion/ChatGPT Image 10 sept 2026, 12_47_36 a.m..png", title: "ECLIPSE OF THOUGHT", desc: "Eclipse of Thought explores the duality between inner chaos and quiet intuition. While a tangled storm of black lines consumes the mind, the bare female form remains poised, cradling the luminous stillness of the moon in the palm of her hand. Against a raw, textured ivory ground, the stark contrast between restless linework and celestial calm reveals the weight of overthinking beside the grace of feminine instinct. A reflection on finding stillness within the noise of our own minds.", price: "300$", tag: "print" },
        { src: "nueva coleccion/ChatGPT Image 9 sept 2026, 09_36_13 p.m..png", title: "BETWEEN LIGHT AND SHADOW", desc: "Between Light and Shadow explores the magnetic tension between two souls existing in opposite worlds. Divided across a stark monochromatic threshold, the floating figures reach for one another, their bodies inverting from darkness into light where they touch. Stripped of color, the raw brushwork emphasizes how connection transforms us at the boundary of who we are and who we love. A reflection on how we find parts of ourselves inside our complete opposite.", price: "300$", tag: "print" },
        { src: "nueva coleccion/ssIwd (1).jpg", title: "DISSOLVING SELF", desc: "Dissolving Self explores the fragile boundary between presence and disappearance. Turned away from the viewer, the female figure emerges in warm, vulnerable flesh tones before fracturing at the shoulders into the surrounding patchwork of muted greens and greys. The charred, unfinished threshold where body meets canvas suggests both loss and transformation, as identity surrenders to the space around it. A reflection on the moments we lose parts of ourselves in order to become whole again.", price: "300$", tag: "print" },
        { src: "nueva coleccion/vision-of-ambition.jpg", title: "BEYOND THE EGO", desc: "Beyond the Ego explores the conflict between societal control, monetary ambition, and raw human emotion. Featured and acquired by esteemed collectors at The Collectors' Gala in New York City (presented by OVONO Agency, curated by Katrina Chiovon, benefiting non-profit CSOAF). Suspended above a sharp black suit and a tie forged from dollar bills, the sacred geometric pyramid houses an unblinking eye—representing constant perception and ambition. Above it, a heart and brain split in half balance emotion and intellect. A reflection on the systems that structure our lives and the raw human heart beneath them.", price: "300$", tag: "original acquired • print" },
        { src: "nueva coleccion/champion-of-light.jpg", title: "CHAMPION OF LIGHT", desc: "Champion of Light pays tribute to the electric spirit of passion, freedom, and raw stage presence. Captured in an iconic stance with fist raised high in defiance and triumph, the figure in vivid yellow radiates against a backdrop of fiery paint splatters and golden warmth. Stripping away inhibition, the work celebrates pure energy, courage, and unapologetic self-expression. A reflection on standing victorious in our own truth and lighting up the darkness around us.", price: "300$", tag: "print" },
        { src: "nueva coleccion/cosmic-duality.jpg", title: "COSMIC DUALITY", desc: "Cosmic Duality explores the vibrant interaction between solar passion and lunar tranquility. Against a swirling galaxy of crimson and violet, a triple-eyed golden sun with a rebellious edge gazes out alongside a cratered, deep-blue moon. Blending surreal pop iconography with cosmic mysticism, the artwork captures the eternal rhythm of day and night, conscious thought and subconscious dreamscape. A reflection on expanding our perception beyond the bounds of reality.", price: "300$", tag: "print" }
    ];

    // Full Static Artworks Playlist (15 static artworks from "cuadros estaticos")
    const fullCollectionArtworks = [
        { src: "cuadros estaticos/hanna art Image 10 sept 2026, 12_36_25 a.m. (1).png", title: "SCARS OF POWER", desc: "Scars of Power explores the tension between ruthless ambition and inner decay. Reimagining an iconic symbol of defiance and excess, the figure stares forward with a heavy, unblinking gaze while fractured planes of rose, shadow, and ochre map the emotional cost beneath the armor. Set against an unforgiving crimson background, the stark black tuxedo frames a portrait of power on the edge of self-destruction. A reflection on the price of conquering the world while fracturing within.", price: "300$", tag: "print" },
        { src: "cuadros estaticos/hanna art Image 10 sept 2026, 12_36_26 a.m. (2).png", title: "THE FALLEN ANGEL", desc: "The Fallen Angel explores the tension between vulnerability and pride. Through a gaze filled with anger, grief, and defiance, the figure exists in the space between loss and resistance. Rendered in black and white, the work strips away distraction and leaves only emotion. The angel has fallen, but his essence remains. A reflection on losing your place without losing yourself.", price: "300$", tag: "print" },
        { src: "cuadros estaticos/hanna art Image 10 sept 2026, 12_36_26 a.m. (3).png", title: "CONFINED", desc: "Confined explores the tension between desire and restriction. The lips become a symbol of expression, sensuality, and identity, while the surrounding lines resemble a structure that contains them. Against the absence of color, red remains alive — suggesting a part of the self that refuses to disappear, even when restrained. A reflection on everything we feel, but do not always allow ourselves to express.", price: "300$", tag: "print" },
        { src: "cuadros estaticos/hanna art Image 10 sept 2026, 12_36_27 a.m. (4).png", title: "TAMING THE SHADOW", desc: "Taming the Shadow explores the intimate bond between feminine grace and untamed instinct. Suspended across a nocturnal sky, a woman in black holds a luminous golden chain tethered to a dark jaguar prowling the surface of the moon. The striking contrast of gold against deep midnight and lunar silver turns control into a delicate dance between reason and wildness. A reflection on embracing the fierce, untamed forces that live within us.", price: "300$", tag: "print" },
        { src: "cuadros estaticos/hanna art Image 10 sept 2026, 12_40_44 a.m. (1).png", title: "UNTAMED FORCE", desc: "Untamed Force explores the raw collision between chaos and determination. Constructed from a whirlwind of restless black lines, the charging bull emerges from a textured ground of weathered gold, ash, and crimson bursts. Every tangled stroke captures motion, fury, and resilience, refusing to be still or contained within a single outline. A reflection on the primal strength that drives us forward through resistance.", price: "300$", tag: "print" },
        { src: "cuadros estaticos/hanna art Image 10 sept 2026, 12_40_45 a.m. (2).png", title: "CAROL — WRITTEN IN GOLD", desc: "Carol — Written in Gold explores the intersection of youthful vulnerability and quiet resilience. Framed in an intimate close-up, her wide, searching eyes and glittery purple nose strip contrast playful innocence with emotional depth. Behind her, a radiant amber field is inscribed with calligraphy celebrating individuality, youth, and inner divinity. A reflection on wearing our healing openly while stepping into our own power.", price: "300$", tag: "print" },
        { src: "cuadros estaticos/hanna art Image 10 sept 2026, 12_40_46 a.m. (3).png", title: "FELINE INSTINCT", desc: "Feline Instinct explores the playful duality between innocence and fierce individuality. With piercing blue eyes and a guarded yet curious expression, the figure stands against an electric pink leopard-print backdrop shimmering with dark glitter. Merging contemporary pop sensibility with bold tactile textures, the work celebrates unapologetic femininity and self-expression. A reflection on the balance between softness and wild independence.", price: "300$", tag: "print" },
        { src: "cuadros estaticos/hanna art Image 10 sept 2026, 12_40_46 a.m. (4).png", title: "CAROL — PURE GAZE", desc: "Carol — Pure Gaze distills the portrait into a study of stillness, color, and emotional presence. Stripped of background inscriptions, the vibrant golden-yellow field amplifies the tenderness of her blush, the sparkle of the violet nose strip, and the depth of her upward gaze. Bold pop contours meet raw painted texture to create a moment of quiet wonder. A reflection on clarity, youth, and the unspoken language of the eyes.", price: "300$", tag: "print" },
        { src: "cuadros estaticos/hanna art Image 10 sept 2026, 12_44_09 a.m. (1).png", title: "PINK NOSTALGIA", desc: "Pink Nostalgia explores the contrast between childhood iconography and raw contemporary expression. Set against an electric cobalt blue backdrop, the familiar pink figure is reimagined through jagged, restless black linework and heavy impasto brushstrokes. His contemplative pose and heavy-lidded yellow gaze transform a playful memory into a mood of ironic cool and quiet introspection. A reflection on how the icons of our past take on new edges as we grow.", price: "300$", tag: "print" },
        { src: "cuadros estaticos/hanna art Image 10 sept 2026, 12_44_10 a.m. (2).png", title: "ECHOES OF IDENTITY", desc: "Echoes of Identity explores the multiplicity of the human self and the masks we carry within. Interlocking profiles and watchful eyes share boundaries in continuous black linework, making it impossible to tell where one face ends and another begins. Layered over weathered vertical washes of teal, ochre, and ash with visceral crimson splatters, the composition pulses with raw psychological tension. A reflection on the many versions of ourselves that coexist beneath the surface.", price: "300$", tag: "print" },
        { src: "cuadros estaticos/hanna art Image 10 sept 2026, 12_44_10 a.m. (3).png", title: "MIDNIGHT REVERIE", desc: "Midnight Reverie explores the raw beauty of defiance, solitude, and urban nights. Outlined in electric violet with bruised pastel tones of lilac and ice blue, the figure commands attention through exaggerated coral lashes and a slow-burning cigarette held between dark lips. Against a distressed industrial ground of slate grey and rust, vulnerability and attitude merge into a single unapologetic gaze. A reflection on finding glamour and truth in our most unfiltered moments.", price: "300$", tag: "print" },
        { src: "cuadros estaticos/hanna art Image 10 sept 2026, 12_44_11 a.m. (4).png", title: "TIME IN BLOOM", desc: "Time in Bloom pays homage to surrealism through a vibrant dialogue between madness, genius, and the passage of time. Wide-eyed and electric in warm golden tones, the iconic figure holds a melting silver clock while white daisies blossom from the tips of his upturned mustache. Over a weathered tapestry of olive, turquoise, and black splatter, the rigidity of time surrenders to imagination and play. A reflection on how art bends reality and turns the fleeting into the eternal.", price: "300$", tag: "print" },
        { src: "cuadros estaticos/vision-of-ambition.jpg", title: "BEYOND THE EGO", desc: "Beyond the Ego explores the conflict between societal control, monetary ambition, and raw human emotion. Featured and acquired by esteemed collectors at The Collectors' Gala in New York City (presented by OVONO Agency, curated by Katrina Chiovon, benefiting non-profit CSOAF). Suspended above a sharp black suit and a tie forged from dollar bills, the sacred geometric pyramid houses an unblinking eye—representing constant perception and ambition. Above it, a heart and brain split in half balance emotion and intellect. A reflection on the systems that structure our lives and the raw human heart beneath them.", price: "300$", tag: "original acquired • print" },
        { src: "cuadros estaticos/champion-of-light.jpg", title: "CHAMPION OF LIGHT", desc: "Champion of Light pays tribute to the electric spirit of passion, freedom, and raw stage presence. Captured in an iconic stance with fist raised high in defiance and triumph, the figure in vivid yellow radiates against a backdrop of fiery paint splatters and golden warmth. Stripping away inhibition, the work celebrates pure energy, courage, and unapologetic self-expression. A reflection on standing victorious in our own truth and lighting up the darkness around us.", price: "300$", tag: "print" },
        { src: "cuadros estaticos/cosmic-duality.jpg", title: "COSMIC DUALITY", desc: "Cosmic Duality explores the vibrant interaction between solar passion and lunar tranquility. Against a swirling galaxy of crimson and violet, a triple-eyed golden sun with a rebellious edge gazes out alongside a cratered, deep-blue moon. Blending surreal pop iconography with cosmic mysticism, the artwork captures the eternal rhythm of day and night, conscious thought and subconscious dreamscape. A reflection on expanding our perception beyond the bounds of reality.", price: "300$", tag: "print" }
    ];
    
    let activeCollectionList = fullCollectionArtworks;
    let currentCollectionIndex = 0;
    let isCollectionTransitioning = false;

    // Helper for intro video: plays ONCE right after loading and freezes on the final frame
    function prepareIntroVideo(v) {
        if (!v) return;
        v.muted = true;
        v.defaultMuted = true;
        v.playsInline = true;
        v.loop = false;
        v.setAttribute('muted', '');
        v.setAttribute('playsinline', '');
        v.setAttribute('webkit-playsinline', '');
        v.removeAttribute('loop');

        // Freeze on final frame when finished
        v.addEventListener('ended', () => {
            v.pause();
        });
    }

    // Helper for gallery videos: loops continuously
    function prepareGalleryVideo(v) {
        if (!v) return;
        v.muted = true;
        v.defaultMuted = true;
        v.playsInline = true;
        v.loop = true;
        v.setAttribute('muted', '');
        v.setAttribute('playsinline', '');
        v.setAttribute('webkit-playsinline', '');
        v.setAttribute('loop', '');

        v.addEventListener('ended', () => {
            v.currentTime = 0;
            v.play?.()?.catch(() => {});
        });
    }

    prepareIntroVideo(introVideo);
    prepareGalleryVideo(videoA);
    prepareGalleryVideo(videoB);

    // One-time interaction fallback to ensure video play without native UI buttons on strict devices
    const triggerVideoPlay = () => {
        if (introVideo && introVideo.paused) introVideo.play?.()?.catch(() => {});
        const activeVid = (videoA && videoA.classList.contains('active')) ? videoA : videoB;
        if (activeVid && activeVid.paused) {
            activeVid.play?.()?.catch(() => {});
        }
    };
    window.addEventListener('touchstart', triggerVideoPlay, { passive: true, once: true });
    window.addEventListener('click', triggerVideoPlay, { passive: true, once: true });

    // Make intro section visible
    if (introSection) gsap.set(introSection, { autoAlpha: 1 });

    let hasStartedIntro = false;
    function startIntroSequence() {
        if (hasStartedIntro) return;
        hasStartedIntro = true;

        // 1. Fade out loading overlay first
        gsap.to(loadingOverlay, {
            autoAlpha: 0,
            duration: 0.4,
            ease: "power2.inOut",
            onComplete: () => {
                // 2. Play videoloader.mp4 from frame 0 right after loading disappears!
                if (introVideo) {
                    try {
                        introVideo.currentTime = 0;
                    } catch(e) {}
                    introVideo.play?.()?.catch(e => console.log("Intro video play prevented:", e));
                }

                // 3. Reveal logo signature and all buttons cleanly
                gsap.timeline()
                    .fromTo(logoWrapper.querySelector('svg'), 
                        { clipPath: "polygon(0% 0%, 0% 0%, 0% 100%, 0% 100%)" },
                        { 
                            clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)", 
                            duration: 1.2, 
                            ease: "power2.inOut" 
                        }, "+=0.1"
                    )
                    .to([aboutBtn, collectionBtn, nuevaColeccionBtn, exhibitionsBtn, verArteBtn, '#home-floating-footer'], {
                        autoAlpha: 1,
                        y: 0,
                        duration: 0.8,
                        stagger: 0.12,
                        ease: "power2.out",
                        onComplete: () => {
                            // Subtle pulse of minimalist underline on entry
                            gsap.fromTo('.btn-line', 
                                { scaleX: 0 },
                                { scaleX: 0.4, duration: 0.5, stagger: 0.08, ease: 'power2.out', yoyo: true, repeat: 1 }
                            );
                        }
                    }, "-=0.2");
            }
        });
    }

    // GSAP Underline & Frosted Blur Shimmer hover animation for Apple Squircle buttons
    document.querySelectorAll('.glass-btn').forEach(btn => {
        const line = btn.querySelector('.btn-line');
        const shimmer = btn.querySelector('.btn-blur-shimmer');

        btn.addEventListener('mouseenter', () => {
            if (line) {
                gsap.to(line, {
                    scaleX: 1,
                    duration: 0.35,
                    ease: "power2.out"
                });
            }
            if (shimmer) {
                gsap.fromTo(shimmer, 
                    { opacity: 0, scale: 0.6 },
                    { opacity: 1, scale: 1, duration: 0.45, ease: "power2.out" }
                );
            }
            gsap.to(btn, {
                scale: 1.035,
                duration: 0.3,
                ease: "power2.out"
            });
        });

        btn.addEventListener('mouseleave', () => {
            if (line) {
                gsap.to(line, {
                    scaleX: 0,
                    duration: 0.3,
                    ease: "power2.in"
                });
            }
            if (shimmer) {
                gsap.to(shimmer, {
                    opacity: 0,
                    scale: 0.6,
                    duration: 0.35,
                    ease: "power2.in"
                });
            }
            gsap.to(btn, {
                scale: 1,
                duration: 0.3,
                ease: "power2.out"
            });
        });
    });

    // Animate loading bar and start intro sequence
    gsap.to(loadingBar, {
        width: "100%",
        duration: 0.7,
        ease: "power2.inOut",
        onComplete: () => {
            startIntroSequence();
        }
    });

    // Absolute safety fallback timer to guarantee loading screen disappears and video starts from 0
    setTimeout(startIntroSequence, 900);

    // About Me Section Elements
    const aboutSection = document.getElementById('about-section');
    const closeAboutBtn = document.getElementById('close-about-btn');
    const aboutHeroImg = document.getElementById('about-hero-img');
    const prevAboutImg = document.getElementById('prev-about-img');
    const nextAboutImg = document.getElementById('next-about-img');
    const aboutThumbs = document.querySelectorAll('.about-thumbnails .thumb');

    const aboutPhotos = [
        "aboutme/PHOTO-2026-08-31-17-37-57.jpg",
        "aboutme/PHOTO-2026-08-31-17-37-58.jpg",
        "aboutme/PHOTO-2026-08-31-17-37-57 2.jpg",
        "aboutme/PHOTO-2026-08-31-17-37-57 3.jpg"
    ];
    let currentAboutPhotoIndex = 0;

    function updateAboutHeroPhoto(index) {
        currentAboutPhotoIndex = index;
        gsap.to(aboutHeroImg, {
            opacity: 0,
            duration: 0.25,
            ease: "power2.in",
            onComplete: () => {
                aboutHeroImg.src = aboutPhotos[currentAboutPhotoIndex];
                gsap.to(aboutHeroImg, {
                    opacity: 1,
                    duration: 0.35,
                    ease: "power2.out"
                });
            }
        });

        aboutThumbs.forEach((thumb, i) => {
            if (i === currentAboutPhotoIndex) {
                thumb.classList.add('active');
            } else {
                thumb.classList.remove('active');
            }
        });
    }

    prevAboutImg.addEventListener('click', () => {
        const prevIndex = (currentAboutPhotoIndex - 1 + aboutPhotos.length) % aboutPhotos.length;
        updateAboutHeroPhoto(prevIndex);
    });

    nextAboutImg.addEventListener('click', () => {
        const nextIndex = (currentAboutPhotoIndex + 1) % aboutPhotos.length;
        updateAboutHeroPhoto(nextIndex);
    });

    aboutThumbs.forEach(thumb => {
        thumb.addEventListener('click', (e) => {
            const idx = parseInt(e.currentTarget.getAttribute('data-index'), 10);
            if (!isNaN(idx)) {
                updateAboutHeroPhoto(idx);
            }
        });
    });

    // ABOUT ME Click Interaction -> Go to Full Page White Section
    aboutBtn.addEventListener('click', () => {
        const transitionTl = gsap.timeline();

        // Fade out Intro Section
        transitionTl.to(introSection, {
            autoAlpha: 0,
            duration: 0.6,
            ease: "power2.inOut"
        });

        // Animate persistent logo to top center AND apply INVERT filter (black logo)
        transitionTl.to(persistentLogo, {
            top: "7%",
            scale: 0.32,
            duration: 0.8,
            ease: "power2.inOut",
            onStart: () => {
                persistentLogo.classList.add('invert-logo');
                if (mobileHamburger) mobileHamburger.classList.add('invert');
            }
        }, "<");

        // Fade in White About Section
        transitionTl.to(aboutSection, {
            autoAlpha: 1,
            duration: 0.8,
            ease: "power2.inOut"
        }, "-=0.3");
    });

    closeAboutBtn.addEventListener('click', () => {
        const transitionTl = gsap.timeline();

        // Fade out About Section
        transitionTl.to(aboutSection, {
            autoAlpha: 0,
            duration: 0.6,
            ease: "power2.inOut"
        });

        // Return persistent logo to middle AND remove INVERT filter (white logo)
        transitionTl.to(persistentLogo, {
            top: "45%",
            scale: 1,
            duration: 0.8,
            ease: "power2.inOut",
            onStart: () => {
                persistentLogo.classList.remove('invert-logo');
                if (mobileHamburger) mobileHamburger.classList.remove('invert');
            }
        }, "<");

        // Fade in Intro Section
        transitionTl.to(introSection, {
            autoAlpha: 1,
            duration: 0.8,
            ease: "power2.inOut"
        }, "-=0.4");
    });

    // EXHIBITIONS & MILESTONES Press Lightbox Gallery (5 Gala Photos)
    const galaHeroImg = document.getElementById('gala-hero-img');
    const galaHeroCaption = document.getElementById('gala-hero-caption');
    const prevGalaImg = document.getElementById('prev-gala-img');
    const nextGalaImg = document.getElementById('next-gala-img');
    const galaThumbs = document.querySelectorAll('#gala-thumbnails .press-thumb');

    const galaPressPhotos = [
        {
            src: "exhibitions/hanan-mahmud-beyond-the-ego-solo.jpg",
            alt: "Visual artist Hanan Mahmud standing beside her original painting Beyond the Ego at The Collectors' Gala at Fandi Mata Brooklyn",
            caption: "01 / 05 — Artist Hanan Mahmud beside her exhibited original acrylic painting \"Beyond the Ego\" at Fandi Mata, Williamsburg, Brooklyn."
        },
        {
            src: "exhibitions/ovono-collectors-gala-press-feature.jpg",
            alt: "Official OVONO Agency New York Press Announcement for Hanan Mahmud artwork acquisition",
            caption: "02 / 05 — Official OVONO Agency New York press feature announcing the collector acquisition of Hanan Mahmud's \"Beyond the Ego\" alongside curator Katrina Chiovon."
        },
        {
            src: "exhibitions/hanan-mahmud-collectors-gala-group.jpg",
            alt: "Hanan Mahmud celebrating artwork acquisition alongside curator Katrina Chiovon and esteemed collectors",
            caption: "03 / 05 — Hanan Mahmud celebrating the acquisition of \"Beyond the Ego\" with curator Katrina Chiovon, acquiring collectors, and co-hosts at The Collectors' Gala (11.11)."
        },
        {
            src: "exhibitions/hanan-mahmud-gala-curators-collectors.jpg",
            alt: "Editorial group portrait at The Collectors' Gala at Fandi Mata Brooklyn",
            caption: "04 / 05 — Curatorial and collector celebration portrait at Fandi Mata in Williamsburg, Brooklyn, benefiting arts education non-profit CSOAF."
        },
        {
            src: "exhibitions/beyond-the-ego-painting.jpg",
            alt: "Beyond the Ego original mixed-media acrylic painting by Hanan Mahmud",
            caption: "05 / 05 — High-resolution canvas detail of \"Beyond the Ego\" (Acrylic & Mixed Media on Canvas) by Hanan Mahmud — Original Acquired."
        }
    ];
    let currentGalaPhotoIndex = 0;

    function updateGalaHeroPhoto(index) {
        if (!galaHeroImg) return;
        currentGalaPhotoIndex = index;
        const item = galaPressPhotos[currentGalaPhotoIndex];
        gsap.to(galaHeroImg, {
            opacity: 0,
            duration: 0.22,
            ease: "power2.in",
            onComplete: () => {
                galaHeroImg.src = item.src;
                galaHeroImg.alt = item.alt;
                if (galaHeroCaption) galaHeroCaption.textContent = item.caption;
                gsap.to(galaHeroImg, {
                    opacity: 1,
                    duration: 0.32,
                    ease: "power2.out"
                });
            }
        });

        galaThumbs.forEach((thumb, i) => {
            if (i === currentGalaPhotoIndex) {
                thumb.classList.add('active');
            } else {
                thumb.classList.remove('active');
            }
        });
    }

    if (prevGalaImg) {
        prevGalaImg.addEventListener('click', () => {
            const prevIdx = (currentGalaPhotoIndex - 1 + galaPressPhotos.length) % galaPressPhotos.length;
            updateGalaHeroPhoto(prevIdx);
        });
    }

    if (nextGalaImg) {
        nextGalaImg.addEventListener('click', () => {
            const nextIdx = (currentGalaPhotoIndex + 1) % galaPressPhotos.length;
            updateGalaHeroPhoto(nextIdx);
        });
    }

    if (galaHeroImg) {
        galaHeroImg.addEventListener('click', () => {
            const nextIdx = (currentGalaPhotoIndex + 1) % galaPressPhotos.length;
            updateGalaHeroPhoto(nextIdx);
        });

        let galaTouchStartX = 0;
        galaHeroImg.addEventListener('touchstart', (e) => {
            galaTouchStartX = e.changedTouches[0].screenX;
        }, { passive: true });
        galaHeroImg.addEventListener('touchend', (e) => {
            const diff = e.changedTouches[0].screenX - galaTouchStartX;
            if (diff < -40) {
                updateGalaHeroPhoto((currentGalaPhotoIndex + 1) % galaPressPhotos.length);
            } else if (diff > 40) {
                updateGalaHeroPhoto((currentGalaPhotoIndex - 1 + galaPressPhotos.length) % galaPressPhotos.length);
            }
        }, { passive: true });
    }

    galaThumbs.forEach(thumb => {
        thumb.addEventListener('click', (e) => {
            const idx = parseInt(e.currentTarget.getAttribute('data-index'), 10);
            if (!isNaN(idx)) {
                updateGalaHeroPhoto(idx);
            }
        });
    });

    // EXHIBITIONS & MILESTONES Click Interaction -> Go to Full Page White Section
    if (exhibitionsBtn) {
        exhibitionsBtn.addEventListener('click', () => {
            const transitionTl = gsap.timeline();

            // Fade out Intro Section
            transitionTl.to(introSection, {
                autoAlpha: 0,
                duration: 0.6,
                ease: "power2.inOut"
            });

            // Animate persistent logo to top center AND apply INVERT filter (black logo)
            transitionTl.to(persistentLogo, {
                top: "7%",
                scale: 0.32,
                duration: 0.8,
                ease: "power2.inOut",
                onStart: () => {
                    persistentLogo.classList.add('invert-logo');
                    if (mobileHamburger) mobileHamburger.classList.add('invert');
                }
            }, "<");

            // Fade in White Exhibitions Section
            transitionTl.to(exhibitionsSection, {
                autoAlpha: 1,
                duration: 0.8,
                ease: "power2.inOut"
            }, "-=0.3");
        });
    }

    if (closeExhibitionsBtn) {
        closeExhibitionsBtn.addEventListener('click', () => {
            const transitionTl = gsap.timeline();

            // Fade out Exhibitions Section
            transitionTl.to(exhibitionsSection, {
                autoAlpha: 0,
                duration: 0.6,
                ease: "power2.inOut"
            });

            // Return persistent logo to middle AND remove INVERT filter (white logo)
            transitionTl.to(persistentLogo, {
                top: "45%",
                scale: 1,
                duration: 0.8,
                ease: "power2.inOut",
                onStart: () => {
                    persistentLogo.classList.remove('invert-logo');
                    if (mobileHamburger) mobileHamburger.classList.remove('invert');
                }
            }, "<");

            // Fade in Intro Section
            transitionTl.to(introSection, {
                autoAlpha: 1,
                duration: 0.8,
                ease: "power2.inOut"
            }, "-=0.4");
        });
    }

    // Ver Arte Click Interaction -> Go to Video Gallery
    verArteBtn.addEventListener('click', () => {
        const transitionTl = gsap.timeline();

        // Fade out Intro Section AND background intro video
        transitionTl.to([introSection, introVideoContainer], {
            autoAlpha: 0,
            scale: 1.05,
            duration: 0.8,
            ease: "power2.inOut"
        });

        // Animate persistent logo to top center
        transitionTl.to(persistentLogo, {
            top: "8%",
            scale: 0.35,
            duration: 1,
            ease: "power2.inOut"
        }, "<");

        // Play active video and fade in Gallery
        transitionTl.call(() => {
            if (videoA) videoA.play?.()?.catch(e => console.log("Video autoplay prevented:", e));
        });

        transitionTl.to(gallerySection, {
            autoAlpha: 1,
            duration: 1,
            ease: "power2.inOut"
        }, "-=0.4");

        // Fade in controls
        transitionTl.to(controls, {
            autoAlpha: 1,
            y: 0,
            duration: 0.8,
            ease: "power2.out"
        }, "-=0.2");
    });

    const closeGalleryBtn = document.getElementById('close-gallery-btn');
    if (closeGalleryBtn) {
        closeGalleryBtn.addEventListener('click', () => {
            const transitionTl = gsap.timeline();

            // Fade out gallery section and controls
            transitionTl.to([gallerySection, controls], {
                autoAlpha: 0,
                duration: 0.6,
                ease: "power2.inOut",
                onComplete: () => {
                    if (videoA) videoA.pause?.();
                    if (videoB) videoB.pause?.();
                }
            });

            // Return persistent logo to middle
            transitionTl.to(persistentLogo, {
                top: "45%",
                scale: 1,
                duration: 0.8,
                ease: "power2.inOut"
            }, "<");

            // Fade in Intro Section AND background intro video container
            transitionTl.to([introSection, introVideoContainer], {
                autoAlpha: 1,
                scale: 1,
                duration: 0.8,
                ease: "power2.inOut"
            }, "-=0.4");
        });
    }

    // VER COLECCIÓN COMPLETA Click Interaction -> Go to White Static Carousel
    function updateCollectionSlideContent(index) {
        const data = activeCollectionList[index];
        collectionImage.src = data.src;
        collectionTitle.textContent = data.title;
        collectionDesc.textContent = data.desc;
        if (collectionPrice) collectionPrice.textContent = data.price || "300$";
        if (collectionTag) collectionTag.textContent = data.tag || "print";
        const currentStr = String(index + 1).padStart(2, '0');
        const totalStr = String(activeCollectionList.length).padStart(2, '0');
        collectionCounter.textContent = `${currentStr} / ${totalStr}`;
    }

    function openCollectionSection() {
        updateCollectionSlideContent(currentCollectionIndex);

        const transitionTl = gsap.timeline();

        // Fade out Intro Section
        transitionTl.to(introSection, {
            autoAlpha: 0,
            duration: 0.6,
            ease: "power2.inOut"
        });

        // Animate persistent logo to top center AND apply INVERT filter (black logo)
        transitionTl.to(persistentLogo, {
            top: "7%",
            scale: 0.32,
            duration: 0.8,
            ease: "power2.inOut",
            onStart: () => {
                persistentLogo.classList.add('invert-logo');
                if (mobileHamburger) mobileHamburger.classList.add('invert');
            }
        }, "<");

        // Fade in White Collection Section
        transitionTl.to(collectionSection, {
            autoAlpha: 1,
            duration: 0.8,
            ease: "power2.inOut"
        }, "-=0.3");
    }

    collectionBtn.addEventListener('click', () => {
        activeCollectionList = fullCollectionArtworks;
        currentCollectionIndex = 0;
        openCollectionSection();
    });

    closeCollectionBtn.addEventListener('click', () => {
        const transitionTl = gsap.timeline();

        // Fade out Collection Section
        transitionTl.to(collectionSection, {
            autoAlpha: 0,
            duration: 0.6,
            ease: "power2.inOut"
        });

        // Return persistent logo to middle AND remove INVERT filter (white logo)
        transitionTl.to(persistentLogo, {
            top: "45%",
            scale: 1,
            duration: 0.8,
            ease: "power2.inOut",
            onStart: () => {
                persistentLogo.classList.remove('invert-logo');
                if (mobileHamburger) mobileHamburger.classList.remove('invert');
            }
        }, "<");

        // Fade in Intro Section
        transitionTl.to(introSection, {
            autoAlpha: 1,
            duration: 0.8,
            ease: "power2.inOut"
        }, "-=0.4");
    });

    if (nuevaColeccionBtn) {
        nuevaColeccionBtn.addEventListener('click', () => {
            activeCollectionList = newCollectionArtworks;
            currentCollectionIndex = 0;
            openCollectionSection();
        });
    }

    // Mobile Hamburger Menu Interactivity
    function toggleMobileMenu(forceClose = false) {
        if (!mobileHamburger || !mobileNavOverlay) return;
        const isOpen = mobileHamburger.classList.contains('open');
        if (isOpen || forceClose) {
            mobileHamburger.classList.remove('open');
            mobileNavOverlay.classList.remove('active');
        } else {
            mobileHamburger.classList.add('open');
            mobileNavOverlay.classList.add('active');
            
            // GSAP Stagger animation for mobile menu links
            gsap.fromTo('.mobile-nav-link', 
                { opacity: 0, y: 18 },
                { opacity: 1, y: 0, duration: 0.45, stagger: 0.08, ease: 'power2.out' }
            );
        }
    }

    if (mobileHamburger) {
        mobileHamburger.addEventListener('click', () => {
            toggleMobileMenu();
        });
    }

    if (mobileNavNewCollection) {
        mobileNavNewCollection.addEventListener('click', (e) => {
            e.preventDefault();
            toggleMobileMenu(true);
            activeCollectionList = newCollectionArtworks;
            currentCollectionIndex = 0;
            openCollectionSection();
        });
    }

    if (mobileNavExhibitions) {
        mobileNavExhibitions.addEventListener('click', (e) => {
            e.preventDefault();
            toggleMobileMenu(true);
            if (exhibitionsBtn) exhibitionsBtn.click();
        });
    }

    if (mobileNavImmersive) {
        mobileNavImmersive.addEventListener('click', (e) => {
            e.preventDefault();
            toggleMobileMenu(true);
            verArteBtn.click();
        });
    }

    if (mobileNavCollection) {
        mobileNavCollection.addEventListener('click', (e) => {
            e.preventDefault();
            toggleMobileMenu(true);
            activeCollectionList = fullCollectionArtworks;
            currentCollectionIndex = 0;
            openCollectionSection();
        });
    }

    if (mobileNavAbout) {
        mobileNavAbout.addEventListener('click', (e) => {
            e.preventDefault();
            toggleMobileMenu(true);
            aboutBtn.click();
        });
    }

    function goToCollectionSlide(newIndex) {
        if (isCollectionTransitioning || newIndex === currentCollectionIndex) return;
        isCollectionTransitioning = true;

        currentCollectionIndex = newIndex;

        const slideElements = [collectionImage, collectionTitle, collectionDesc, collectionPriceBox].filter(Boolean);

        gsap.to(slideElements, {
            opacity: 0,
            y: 8,
            duration: 0.3,
            ease: "power2.in",
            onComplete: () => {
                updateCollectionSlideContent(currentCollectionIndex);
                gsap.to(slideElements, {
                    opacity: 1,
                    y: 0,
                    duration: 0.4,
                    stagger: 0.08,
                    ease: "power2.out",
                    onComplete: () => {
                        isCollectionTransitioning = false;
                    }
                });
            }
        });
    }

    nextCollectionBtn.addEventListener('click', () => {
        const nextIndex = (currentCollectionIndex + 1) % activeCollectionList.length;
        goToCollectionSlide(nextIndex);
    });

    prevCollectionBtn.addEventListener('click', () => {
        const prevIndex = (currentCollectionIndex - 1 + activeCollectionList.length) % activeCollectionList.length;
        goToCollectionSlide(prevIndex);
    });

    // Clicking image or artwork box advances to next slide
    if (collectionImage) {
        collectionImage.style.cursor = 'pointer';
        collectionImage.addEventListener('click', () => {
            const nextIndex = (currentCollectionIndex + 1) % activeCollectionList.length;
            goToCollectionSlide(nextIndex);
        });
    }

    const collectionArtworkBox = document.querySelector('.collection-artwork-box');
    if (collectionArtworkBox) {
        collectionArtworkBox.style.cursor = 'pointer';
    }

    // Touch Swipe gestures for Collection Section
    let touchStartX = 0;
    let touchEndX = 0;

    if (collectionSection) {
        collectionSection.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
        }, { passive: true });

        collectionSection.addEventListener('touchend', (e) => {
            touchEndX = e.changedTouches[0].screenX;
            const diffX = touchEndX - touchStartX;
            if (diffX < -40) {
                // Swipe left -> Next slide
                const nextIndex = (currentCollectionIndex + 1) % activeCollectionList.length;
                goToCollectionSlide(nextIndex);
            } else if (diffX > 40) {
                // Swipe right -> Prev slide
                const prevIndex = (currentCollectionIndex - 1 + activeCollectionList.length) % activeCollectionList.length;
                goToCollectionSlide(prevIndex);
            }
        }, { passive: true });
    }

    // Keyboard Arrow navigation (Left / Right / Escape)
    document.addEventListener('keydown', (e) => {
        if (collectionSection && window.getComputedStyle(collectionSection).visibility === 'visible') {
            if (e.key === 'ArrowRight') {
                const nextIndex = (currentCollectionIndex + 1) % activeCollectionList.length;
                goToCollectionSlide(nextIndex);
            } else if (e.key === 'ArrowLeft') {
                const prevIndex = (currentCollectionIndex - 1 + activeCollectionList.length) % activeCollectionList.length;
                goToCollectionSlide(prevIndex);
            } else if (e.key === 'Escape') {
                if (closeCollectionBtn) closeCollectionBtn.click();
            }
        }
    });

    // Gallery Video Navigation Logic
    function updateCounter() {
        const currentStr = String(currentIndex + 1).padStart(2, '0');
        const totalStr = String(galleryVideos.length).padStart(2, '0');
        galleryCounter.textContent = `${currentStr} / ${totalStr}`;
    }

    function goToSlide(newIndex) {
        if (isTransitioning || newIndex === currentIndex) return;
        isTransitioning = true;

        currentIndex = newIndex;
        updateCounter();

        const activeVideo = (videoA && videoA.classList.contains('active')) ? videoA : videoB;
        const inactiveVideo = activeVideo === videoA ? videoB : videoA;

        if (inactiveVideo) {
            inactiveVideo.src = galleryVideos[currentIndex];
            inactiveVideo.play?.()?.catch(e => console.log("Video play prevented:", e));

            gsap.to(inactiveVideo, {
                opacity: 1,
                duration: 0.8,
                ease: "power2.inOut",
                onStart: () => {
                    inactiveVideo.classList.add('active');
                }
            });
        }

        if (activeVideo) {
            gsap.to(activeVideo, {
                opacity: 0,
                duration: 0.8,
                ease: "power2.inOut",
                onComplete: () => {
                    activeVideo.classList.remove('active');
                    activeVideo.pause?.();
                    isTransitioning = false;
                }
            });
        }
    }

    nextBtn.addEventListener('click', () => {
        const nextIndex = (currentIndex + 1) % galleryVideos.length;
        goToSlide(nextIndex);
    });

    prevBtn.addEventListener('click', () => {
        const prevIndex = (currentIndex - 1 + galleryVideos.length) % galleryVideos.length;
        goToSlide(prevIndex);
    });
});
