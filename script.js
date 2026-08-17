document.addEventListener("DOMContentLoaded", () => {

    gsap.registerPlugin(ScrollTrigger);

    const mobileMenuButton =
        document.getElementById("mobile-menu-button");

    const mobileMenu =
        document.getElementById("mobile-menu");

    const mobileNavLinks =
        document.querySelectorAll(".mobile-nav-link");

    let menuOpen = false;

    const menuTimeline = gsap.timeline({
        paused: true,
        reversed: true
    });

    menuTimeline
        .set(mobileMenu, {
            display: "block"
        })
        .to(mobileMenu, {
            opacity: 1,
            pointerEvents: "auto",
            duration: 0.3,
            ease: "power2.out"
        })
        .fromTo(
            ".mobile-nav-link",
            {
                y: 30,
                opacity: 0
            },
            {
                y: 0,
                opacity: 1,
                duration: 0.45,
                stagger: 0.08,
                ease: "power3.out"
            },
            "-=0.1"
        );

    function openMobileMenu() {

        menuOpen = true;

        menuTimeline.play();

        mobileMenuButton.textContent = "×";

        mobileMenuButton.setAttribute(
            "aria-label",
            "Close menu"
        );

        mobileMenuButton.setAttribute(
            "aria-expanded",
            "true"
        );

        document.body.classList.add("overflow-hidden");
    }

    function closeMobileMenu() {

        menuOpen = false;

        menuTimeline.reverse();

        mobileMenuButton.textContent = "☰";

        mobileMenuButton.setAttribute(
            "aria-label",
            "Open menu"
        );

        mobileMenuButton.setAttribute(
            "aria-expanded",
            "false"
        );

        document.body.classList.remove("overflow-hidden");
    }

    mobileMenuButton?.addEventListener("click", () => {

        if (menuOpen) {
            closeMobileMenu();
        } else {
            openMobileMenu();
        }

    });

    mobileNavLinks.forEach((link) => {

        link.addEventListener("click", () => {
            closeMobileMenu();
        });

    });

    document.addEventListener("keydown", (event) => {

        if (event.key === "Escape" && menuOpen) {
            closeMobileMenu();
        }

    });

    window.addEventListener("resize", () => {

        if (window.innerWidth >= 768 && menuOpen) {
            closeMobileMenu();
        }

        ScrollTrigger.refresh();

    });


    gsap.timeline()

        .from(".hero-content", {
            opacity: 0,
            y: 40,
            duration: 1,
            ease: "power3.out"
        })

        .from(".molecular-node", {
            scale: 0,
            opacity: 0,
            duration: 0.7,
            stagger: 0.1,
            ease: "back.out(1.7)"
        }, "-=0.6")

        .from(".molecular-center", {
            scale: 0,
            opacity: 0,
            duration: 0.8,
            ease: "back.out(1.7)"
        }, "-=0.5");


    const molecularVisual =
        document.getElementById("molecular-visual");

    if (molecularVisual) {

        gsap.to(molecularVisual, {
            rotation: 360,
            duration: 30,
            repeat: -1,
            ease: "none"
        });

        gsap.to(".molecular-center", {
            scale: 1.25,
            duration: 1.8,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut"
        });

        gsap.to(".molecular-node", {
            scale: 1.4,
            duration: 1.2,
            repeat: -1,
            yoyo: true,
            stagger: 0.15,
            ease: "sine.inOut"
        });

    }


    gsap.to(".hero-content", {

        y: -80,

        scrollTrigger: {
            trigger: "#hero",
            start: "top top",
            end: "bottom top",
            scrub: 1
        }

    });


    gsap.to("#molecular-visual", {

        y: 100,
        scale: 0.85,
        opacity: 0.4,

        scrollTrigger: {
            trigger: "#hero",
            start: "top top",
            end: "bottom top",
            scrub: 1
        }

    });


    document.querySelectorAll("section").forEach((section) => {

        const elements =
            section.querySelectorAll(
                "h2, h3, p, article, strong"
            );

        if (!elements.length) return;

        gsap.from(elements, {

            opacity: 0,
            y: 40,
            duration: 0.8,
            stagger: 0.08,
            ease: "power3.out",

            scrollTrigger: {
                trigger: section,
                start: "top 75%",
                once: true
            }

        });

    });


    document
        .querySelectorAll("#research article")
        .forEach((item, index) => {

            gsap.from(item, {

                x: index % 2 === 0 ? -50 : 50,

                opacity: 0,

                duration: 0.8,

                ease: "power3.out",

                scrollTrigger: {
                    trigger: item,
                    start: "top 85%",
                    once: true
                }

            });

        });


    const statistics =
        document.querySelectorAll("#impact strong");

    statistics.forEach((stat) => {

        const original =
            stat.textContent.trim();

        const number =
            parseFloat(
                original.replace(/[^\d.]/g, "")
            );

        if (isNaN(number)) return;

        const suffix =
            original.replace(/[\d.]/g, "");

        const counter = {
            value: 0
        };

        gsap.to(counter, {

            value: number,

            duration: 2,

            ease: "power2.out",

            scrollTrigger: {
                trigger: stat,
                start: "top 85%",
                once: true
            },

            onUpdate: () => {

                stat.textContent =
                    Math.round(counter.value) +
                    suffix;

            }

        });

    });


    const biologyData = {

        DNA: {
            category: "Information",
            name: "DNA",
            detail:
                "DNA stores the biological information that helps living systems develop, function and reproduce."
        },

        GENE: {
            category: "Blueprint",
            name: "GENE",
            detail:
                "Genes are functional units of DNA that contain instructions influencing biological traits and cellular processes."
        },

        PROTEIN: {
            category: "Function",
            name: "PROTEIN",
            detail:
                "Proteins perform essential functions within living systems, supporting structure, communication and biological activity."
        },

        CELL: {
            category: "System",
            name: "CELL",
            detail:
                "Cells are fundamental biological systems where information, energy and molecular processes work together."
        }

    };


    const biologyButtons =
        document.querySelectorAll(".biology-button");

    const biologyCategory =
        document.getElementById("biology-category");

    const biologyName =
        document.getElementById("biology-name");

    const biologyDetail =
        document.getElementById("biology-detail");

    const biologyCenter =
        document.getElementById("biology-center");


    function updateBiology(type) {

        const data =
            biologyData[type];

        if (!data) return;

        biologyButtons.forEach((button) => {

            const active =
                button.dataset.biology === type;

            button.classList.toggle(
                "bg-lime-400",
                active
            );

            button.classList.toggle(
                "text-black",
                active
            );

            button.classList.toggle(
                "border-lime-400",
                active
            );

            button.classList.toggle(
                "bg-[#182019]",
                !active
            );

            button.classList.toggle(
                "text-white",
                !active
            );

            button.classList.toggle(
                "border-lime-400/50",
                !active
            );

        });


        gsap.to(
            [
                biologyCategory,
                biologyName,
                biologyDetail
            ],
            {

                opacity: 0,

                y: 10,

                duration: 0.2,

                stagger: 0.03,

                onComplete: () => {

                    biologyCategory.textContent =
                        data.category;

                    biologyName.textContent =
                        data.name;

                    biologyDetail.textContent =
                        data.detail;

                    gsap.to(
                        [
                            biologyCategory,
                            biologyName,
                            biologyDetail
                        ],
                        {

                            opacity: 1,

                            y: 0,

                            duration: 0.4,

                            stagger: 0.05,

                            ease: "power2.out"

                        }
                    );

                }

            }
        );


        if (biologyCenter) {

            gsap.fromTo(

                biologyCenter,

                {
                    scale: 0.7,
                    opacity: 0.3
                },

                {
                    scale: 1.15,
                    opacity: 1,
                    duration: 0.5,
                    yoyo: true,
                    repeat: 1,
                    ease: "power2.out"
                }

            );

        }

    }


    biologyButtons.forEach((button) => {

        button.addEventListener("click", () => {

            updateBiology(
                button.dataset.biology
            );

        });

    });


    const biologyOrbit =
        document.getElementById("biology-orbit");

    if (biologyOrbit) {

        gsap.to(biologyOrbit, {

            rotation: 360,

            duration: 18,

            repeat: -1,

            ease: "none"

        });

    }


    document
        .querySelectorAll("a[href^='#']")
        .forEach((link) => {

            link.addEventListener(
                "click",
                (event) => {

                    const href =
                        link.getAttribute("href");

                    const target =
                        document.querySelector(href);

                    if (!target) return;

                    event.preventDefault();

                    if (menuOpen) {
                        closeMobileMenu();
                    }

                    setTimeout(() => {

                        target.scrollIntoView({
                            behavior: "smooth",
                            block: "start"
                        });

                    }, menuOpen ? 100 : 0);

                }
            );

        });


    document
        .querySelectorAll("a, button")
        .forEach((element) => {

            element.addEventListener(
                "mouseenter",
                () => {

                    gsap.to(element, {
                        duration: 0.2,
                        ease: "power2.out"
                    });

                }
            );

        });


    gsap.from("#contact h2", {

        opacity: 0,

        y: 60,

        duration: 1,

        ease: "power3.out",

        scrollTrigger: {

            trigger: "#contact",

            start: "top 70%",

            once: true

        }

    });


    gsap.set(".biology-button", {

        opacity: 1,

        visibility: "visible"

    });


    ScrollTrigger.refresh();

});