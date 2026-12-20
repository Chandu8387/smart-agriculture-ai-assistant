// ===============================
// Weather Dashboard JavaScript
// ===============================

document.addEventListener("DOMContentLoaded", function () {

    // Search box
    const input = document.querySelector("input[name='city']");

    // Search form
    const form = document.querySelector("form");

    // Search button
    const button = document.querySelector("button");

    // ===============================
    // Press ENTER to Search
    // ===============================

    input.addEventListener("keypress", function (e) {

        if (e.key === "Enter") {

            form.submit();

        }

    });

    // ===============================
    // Loading Animation
    // ===============================

    form.addEventListener("submit", function () {

        button.innerHTML =
        "<i class='fa fa-spinner fa-spin'></i> Loading...";

        button.disabled = true;

    });

});

// ===============================
// Digital Clock
// ===============================

function updateClock(){

    const now=new Date();

    const options={

        weekday:"long",

        year:"numeric",

        month:"long",

        day:"numeric"

    };

    const date=now.toLocaleDateString("en-IN",options);

    const time=now.toLocaleTimeString();

    const clock=document.getElementById("clock");

    if(clock){

        clock.innerHTML=date+" | "+time;

    }

}

setInterval(updateClock,1000);

// ===============================
// Auto Refresh Weather Every
// 10 Minutes
// ===============================

setTimeout(function(){

location.reload();

},600000);