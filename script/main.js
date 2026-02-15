// // trigger to play music in the background with sweetalert
// window.addEventListener('load', () => {
//     Swal.fire({
//         title: 'Do you want to play music in the background?',
//         icon: 'warning',
//         showCancelButton: true,
//         confirmButtonColor: '#3085d6',
//         cancelButtonColor: '#d33',
//         confirmButtonText: 'Yes',
//         cancelButtonText: 'No',
//     }).then((result) => {
//         if (result.isConfirmed) {
//             document.querySelector('.song').play();
//             animationTimeline();
//         } else {
//             animationTimeline();
//         }
//     });
// });

window.addEventListener('click', () => {
    document.querySelector('.song').play();
    animationTimeline();
})



// animation timeline
const animationTimeline = () => {
    // split chars that needs to be animated individually
    let any = document.getElementById("click").style.display = "none";
    const textBoxChars = document.getElementsByClassName("hbd-chatbox")[0];
    const hbd = document.getElementsByClassName("wish-hbd")[0];

    textBoxChars.innerHTML = `<span>${textBoxChars.innerHTML
        .split("")
        .join("</span><span>")}</span>`;

    hbd.innerHTML = `<span>${hbd.innerHTML
        .split("")
        .join("</span><span>")}</span>`;

    const ideaTextTrans = {
        opacity: 0,
        y: -20,
        rotationX: 5,
        skewX: "15deg"
    }

    const ideaTextTransLeave = {
        opacity: 0,
        y: 20,
        rotationY: 5,
        skewX: "-15deg"
    }

    // timeline
    const tl = new TimelineMax();
    tl.timeScale(0.7);
    tl.to(".container", 0.5, {
        visibility: "visible"
    })
    .from(".one", 0.6, {
        opacity: 0,
        y: 10
    })
    .from(".two", 0.4, {
        opacity: 0,
        y: 10
    })
    .to(".one",
        0.6,
        {
            opacity: 0,
            y: 10
        },
    "+=1.5") // was 3.5
    .to(".two",
        0.6,
        {
            opacity: 0,
            y: 10
        },
    "-=0.6")
    .from(".three", 0.6, {
        opacity: 0,
        y: 10
    })
    .to(".three",
        0.6,
        {
            opacity: 0,
            y: 10
        },
    "+=1.2") // was 3
    .staggerFromTo(
    ".baloons img",
    2,                // duration
    {
        opacity: 0.9,
        y: 1200,      // start position (bottom of screen)
    },
    {
        opacity: 1,
        y: -900,      // end position (top of screen)
    },
    0.2               // delay between each balloon
    )
    .from(".four", 0.6, {
        scale: 0.3,
        opacity: 0,
    })
    .from(".fake-btn", 0.3, {
        scale: 0.3,
        opacity: 0,
    })
    .staggerTo(
        ".hbd-chatbox span",
        1.2,
        { visibility: "visible" },
        0.04
    )
    .to(".fake-btn", 0.2, {
        backgroundColor: "rgb(127, 206, 248)",
    },
    "+=1.5") // was 4
    .to(
        ".four",
        0.5,
        {
            scale: 0.3,
            opacity: 0,
            y: -120
        },
    "+=0.8")
    .from(".idea-1", 0.6, ideaTextTrans)
    .to(".idea-1", 0.6, ideaTextTransLeave, "+=1.2") // was 2.5
    .from(".idea-2", 0.6, ideaTextTrans)
    .to(".idea-2", 0.6, ideaTextTransLeave, "+=1.2")
    .from(".idea-3", 0.6, ideaTextTrans)
    .to(".idea-3 strong", 0.4, {
        scale: 1.2,
        x: 10,
        backgroundColor: "rgba(237, 21, 21, 1)",
        color: "#fff",
    })
    .to(".idea-3", 0.6, ideaTextTransLeave, "+=1.2")
    .from(".idea-4", 0.6, ideaTextTrans)
    .to(".idea-4", 0.6, ideaTextTransLeave, "+=1.2")
    .from(
        ".idea-5",
        0.6,
        {
            rotationX: 15,
            rotationZ: -10,
            skewY: "-5deg",
            y: 40,
            opacity: 0,
        },
        "+=0.8"
    )
    .to(
        ".idea-5 span",
        0.6,
        {
            rotation: 90,
            x: 8,
        },
        "+=0.8"
    )
    .to(
        ".idea-5",
        0.6,
        {
            scale: 0.3,
            opacity: 0,
        },
        "+=1"
    )
    .staggerFrom(
        ".idea-6 span",
        0.7,
        {
            scale: 2.5,
            opacity: 0,
            rotation: 15,
            ease: Expo.easeOut,
        },
        0.15
    )
    .staggerTo(
        ".idea-6 span",
        0.7,
        {
            scale: 2.5,
            opacity: 0,
            rotation: -15,
            ease: Expo.easeOut,
        },
        0.15,
        "+=1"
    )
    .staggerFromTo(
        ".baloons img",
        2,
        {
            opacity: 0.9,
            y: 1200,
        },
        {
            opacity: 1,
            y: -900,
        },
        0.2
    )
    .fromTo(".div", 0.8, 
    { scale: 3, opacity: 0, rotationZ: -30 }, 
    { scale: 1, opacity: 1, rotationZ: 0, ease: Power2.easeOut }
    )
    .to(".div", 0.6, 
        { scale: 0.3, opacity: 0, rotationZ: 20, ease: Power2.easeIn,
            onComplete: () => {
        document.querySelector(".div").style.display = "none";
    }
         }
    )
    .fromTo(".div1", 0.8, 
        { scale: 3, opacity: 0, rotationZ: -30 }, 
        { scale: 1, opacity: 1, rotationZ: 0, ease: Power2.easeOut }
    )
    .to(".div1", 0.6, 
        { scale: 0.3, opacity: 0, rotationZ: 20, ease: Power2.easeIn,
            onComplete: () => {
        document.querySelector(".div1").style.display = "none";
    }
         }
    )
    .fromTo(".div2", 0.8, 
        { scale: 3, opacity: 0, rotationZ: -30 }, 
        { scale: 1, opacity: 1, rotationZ: 0, ease: Power2.easeOut }
    )
    .to(".div2", 0.6, 
        { scale: 0.3, opacity: 0, rotationZ: 20, ease: Power2.easeIn,
            onComplete: () => {
        document.querySelector(".div2").style.display = "none";
    }
         }
    )
    .fromTo(".div3", 0.8, 
        { scale: 3, opacity: 0, rotationZ: -30 }, 
        { scale: 1, opacity: 1, rotationZ: 0, ease: Power2.easeOut }
    )
    .to(".div3", 0.6, 
        { scale: 0.3, opacity: 0, rotationZ: 20, ease: Power2.easeIn,
            onComplete: () => {
        document.querySelector(".div3").style.display = "none";
    }
         }
        
    )
    .from(".profile-picture4", 1.2, 
    { 
        scale: 3, 
        opacity: 0, 
        rotationZ: -30,

    } 
    )
    .from(".hat", 0.5, {
        y: 250,
        rotation: -120,
        opacity: 0,
    })
    .staggerFrom(
        ".wish-hbd span",
        0.6,
        {
            opacity: 0,
            y: -40,
            rotation: 120,
            skewX: "20deg",
            ease: Elastic.easeOut.config(1, 0.5),
        },
        0.08
    )
    .staggerFromTo(
        ".wish-hbd span",
        0.6,
        {
            scale: 1.3,
            rotationY: 120,
        },
        {
            scale: 1,
            rotationY: 0,
            color: "#ff69b4",
            ease: Expo.easeOut,
        },
        0.08,
        "party"
    )
    .from(
        ".wish h5",
        0.5,
        {
            opacity: 0,
            y: 10,
        },
        "party"
    )
    .staggerTo(
        ".eight svg",
        1.2,
        {
            visibility: "visible",
            opacity: 0,
            scale: 60,
            repeat: 2,
            repeatDelay: 1,
        },
        0.3
    )
    .to(".six", 0.5, {
        opacity: 0,
        y: 20,
        zIndex: "-1",
    })
    .staggerFrom(".nine p", 0.8, ideaTextTrans, 0.8)
    .to(
        ".last-smile",
        0.5,
        {
            rotation: 90,
        },
        "+=0.8"
    );
}
