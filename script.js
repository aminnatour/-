/* =================================
   SHOVIX PROFILE
   JavaScript
================================= */

document.addEventListener("DOMContentLoaded", () => {

    /* ===============================
       Elements
    =============================== */

    const themeButton =
        document.getElementById("themeButton");

    const shareButton =
        document.getElementById("shareButton");

    const toast =
        document.getElementById("toast");

    const modal =
        document.getElementById("modal");

    const contactButton =
        document.getElementById("contactButton");

    const closeModal =
        document.getElementById("closeModal");

    const year =
        document.getElementById("year");


    /* ===============================
       Current Year
    =============================== */

    year.textContent =
        new Date().getFullYear();


    /* ===============================
       Theme
    =============================== */

    const savedTheme =
        localStorage.getItem("shovix-theme");

    if (savedTheme === "light") {

        document.body.classList.add("light");

        themeButton.textContent = "☀";

    }


    themeButton.addEventListener("click", () => {

        document.body.classList.toggle("light");

        const isLight =
            document.body.classList.contains("light");

        localStorage.setItem(
            "shovix-theme",
            isLight ? "light" : "dark"
        );

        themeButton.textContent =
            isLight ? "☀" : "☾";

    });


    /* ===============================
       Share
    =============================== */

    shareButton.addEventListener(
        "click",
        async () => {

            const shareData = {

                title: "SHOVIX",

                text:
                    "شاهد صفحة SHOVIX الاحترافية",

                url:
                    window.location.href
            };


            try {

                if (
                    navigator.share
                ) {

                    await navigator.share(
                        shareData
                    );

                } else {

                    await navigator.clipboard.writeText(
                        window.location.href
                    );

                    showToast(
                        "تم نسخ رابط الصفحة ✓"
                    );
                }

            } catch (error) {

                console.log(
                    "Share cancelled"
                );

            }

        }
    );


    /* ===============================
       Toast
    =============================== */

    function showToast(message) {

        toast.textContent = message;

        toast.classList.add("show");

        clearTimeout(
            window.toastTimer
        );

        window.toastTimer =
            setTimeout(() => {

                toast.classList.remove(
                    "show"
                );

            }, 2500);

    }


    /* ===============================
       Contact Modal
    =============================== */

    contactButton.addEventListener(
        "click",
        () => {

            modal.classList.add(
                "active"
            );

        }
    );


    closeModal.addEventListener(
        "click",
        () => {

            modal.classList.remove(
                "active"
            );

        }
    );


    modal.addEventListener(
        "click",
        (event) => {

            if (
                event.target === modal
            ) {

                modal.classList.remove(
                    "active"
                );

            }

        }
    );


    /* ===============================
       ESC closes modal
    =============================== */

    document.addEventListener(
        "keydown",
        (event) => {

            if (
                event.key === "Escape"
            ) {

                modal.classList.remove(
                    "active"
                );

            }

        }
    );


    /* ===============================
       More Buttons
    =============================== */

    const moreButtons =
        document.querySelectorAll(
            ".more-button"
        );


    moreButtons.forEach(
        (button) => {

            button.addEventListener(
                "click",
                (event) => {

                    event.preventDefault();

                    event.stopPropagation();

                    showToast(
                        "الرابط جاهز للفتح ✦"
                    );

                }
            );

        }
    );


    /* ===============================
       Link Click Animation
    =============================== */

    const links =
        document.querySelectorAll(
            ".link-card"
        );


    links.forEach(
        (link) => {

            link.addEventListener(
                "click",
                () => {

                    link.style.transform =
                        "scale(.98)";

                    setTimeout(() => {

                        link.style.transform =
                            "";

                    }, 150);

                }
            );

        }
    );


    /* ===============================
       Mouse Glow
    =============================== */

    document.addEventListener(
        "mousemove",
        (event) => {

            const x =
                event.clientX /
                window.innerWidth *
                100;

            const y =
                event.clientY /
                window.innerHeight *
                100;

            document.documentElement.style
                .setProperty(
                    "--mouse-x",
                    `${x}%`
                );

            document.documentElement.style
                .setProperty(
                    "--mouse-y",
                    `${y}%`
                );

        }
    );


    /* ===============================
       Prevent empty links
    =============================== */

    document.querySelectorAll(
        'a[href="#"]'
    ).forEach(
        (link) => {

            link.addEventListener(
                "click",
                (event) => {

                    event.preventDefault();

                    showToast(
                        "أضف الرابط الخاص بك أولاً ✦"
                    );

                }
            );

        }
    );


    /* ===============================
       Console
    =============================== */

    console.log(
        "%c✦ SHOVIX",
        "font-size:25px;font-weight:bold;"
    );

    console.log(
        "Professional Profile Page"
    );

});