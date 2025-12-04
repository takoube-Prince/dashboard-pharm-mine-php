let toggle_sdbar = document.getElementById("bars");
let sideBar = document.querySelector(".nav_column");
let par = document.querySelectorAll(".par");
let img = document.getElementById("img");


toggle_sdbar.addEventListener('click', () => {
    let mainContent = document.querySelector(".main_content");
    let logo = document.querySelector(".logo");
    let nav = document.getElementById("navi");
    
    par.forEach(elt => {
        if(elt.style.display == "none"){
            elt.style.display = "block";
        }else{
            elt.style.display = "none";
        }
    })

    if(img.style.display == "none"){
        img.style.display = "block";
    }else{
        img.style.display = "none";
    }

    if(sideBar.style.width !== "60px"){
        sideBar.style.width = "60px";
        logo.style.width = "60px"
        mainContent.style.flex = "1 0 auto";
        nav.style.flex = "1 0 auto";
    }else{
        sideBar.style.width = "20vw";
        logo.style.width = "20vw"
        mainContent.style.flex = "";
        nav.style.flex = "";
    }
})


let notifIcon = document.querySelector("#notification");
let msgIcon = document.querySelector("#msg");
let profileIcon = document.querySelector("#orange");
let notif = document.querySelector(".notif_div");
let message = document.querySelector(".message_div");
let profile = document.querySelector(".profile_div");

let isMessageVisible = false;

notifIcon.addEventListener('click', () => {
    let notifDisplay = window.getComputedStyle(notif).display;

    if(notifDisplay == "none"){
        notif.style.display = "block";
        message.style.display = "none";
        profile.style.display = "none";

        isMessageVisible = false;
    }else{
        notif.style.display = "none";
    }
})

msgIcon.addEventListener('click', () => {
    if (!isMessageVisible) {
        message.style.display = "block";
        setTimeout(() => {
            message.classList.add("show");
        }, 10);
        notif.style.display = "none";
        profile.style.display = "none";
        isMessageVisible = true;
    } else {
        message.classList.remove("show");
        message.style.display = "none";
        isMessageVisible = false;
    }
});

profileIcon.addEventListener('click', () => {
    let profileDisplay = window.getComputedStyle(profile).display;

    if(profileDisplay == "none"){
        profile.style.display = "block";
        notif.style.display = "none";
        message.style.display = "none";

        isMessageVisible = false;
    }else{
        profile.style.display = "none";
    }
})

document.addEventListener('DOMContentLoaded', () => {
    let logoDiv = document.querySelector(".logo");
    let navi = document.getElementById("navi");

    //adding the three dots icon

    let threeDots = document.createElement("i");
    threeDots.classList.add("fas", "fa-ellipsis-h");
    threeDots.id = "three_dots";
    threeDots.style.fontSize = "18px";
    threeDots.style.color = "white";

    threeDots.addEventListener('click', () => {
        let naviDisplay = window.getComputedStyle(navi).display;

        if(naviDisplay == "none"){
            navi.style.display = "block";
            navi.style.display = "flex";
        }
        else if(navi.style.display == "flex"){
            navi.style.display = "none";

            notif.style.display = "none";
            message.style.display = "none";
            profile.style.display = "none";
        }
    })

    let topNav = document.querySelector(".top");
    topNav.appendChild(threeDots);

    //adding the three bars icon
    let threeBars = document.createElement("i");
    threeBars.classList.add("fas", "fa-bars");
    threeBars.id = "resp_bars";
    threeBars.style.fontSize = "18px";
    threeBars.style.color = "white";

    threeBars.addEventListener('click', () => {

        sideBar.style.display = "block";
        sideBar.style.display = "display";

        threeBars.style.display = "none";

        let cross = document.createElement("i");
        cross.classList.add("fas", "fa-times");
        cross.id = "cross";
        cross.style.fontSize = "18px";
        cross.style.color = "white"

        par.forEach(elt => {
            if(elt.style.display == "none"){
                elt.style.display = "block";
            }
        })

        cross.addEventListener('click', () => {
            sideBar.style.display = "none";
            cross.style.display = "none";
            threeBars.style.display = "block";
        })

        topNav.prepend(cross);
    })

    topNav.prepend(threeBars);
    
    function resize(){
        let windowWidth = window.innerWidth;

        if(windowWidth <= 900){
            navi.style.display = "none";
            notif.style.display = "none";
            message.style.display = "none";
            profile.style.display = "none";

            sideBar.style.display = "none";
            sideBar.style.width = "250px";

            threeBars.style.display = "block";
            topNav.removeChild(cross);

            img.style.display = "block";
            logoDiv.style.width = "20vw";

        }else{
            navi.style.display = "block";
            navi.style.display = "flex";

            sideBar.style.display = "block";
            if(logoDiv.style.width != "60px"){
                logoDiv.style.width = "20vw";
                sideBar.style.width = "20vw";
            }else{
                sideBar.style.width = "60px";
                img.style.display = "none";
                par.forEach(elt => {
                        elt.style.display = "none";
                })
            }

            threeBars.style.display = "none";
        }
    }

    window.addEventListener('resize', resize);
});