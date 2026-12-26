/* ==========================
   SMOOTH SCROLLING
========================== */

const policyLinks = document.querySelectorAll(
    ".sidebar a"
);


policyLinks.forEach(link => {

    link.addEventListener(
        "click",
        function(e){

            e.preventDefault();

            const target =
            document.querySelector(
                this.getAttribute("href")
            );


            if(target){

                window.scrollTo({

                    top:
                    target.offsetTop - 90,

                    behavior:"smooth"

                });

            }

        }
    );

});



/* ==========================
   POLICY SEARCH
========================== */


const searchInput =
document.getElementById(
    "policySearch"
);


const policyCards =
document.querySelectorAll(
    ".policy-card"
);



if(searchInput){


searchInput.addEventListener(
"keyup",
function(){


let searchValue =
this.value.toLowerCase();



policyCards.forEach(card => {


let content =
card.textContent.toLowerCase();



if(content.includes(searchValue)){


card.style.display="block";


}

else{


card.style.display="none";


}



});



});


}



/* ==========================
   ACTIVE SIDEBAR TRACKING
========================== */


const sections =
document.querySelectorAll(
".policy-card"
);



window.addEventListener(
"scroll",
()=>{


let current="";


sections.forEach(section=>{


const sectionTop =
section.offsetTop - 150;



if(window.scrollY >= sectionTop){

current =
section.getAttribute("id");

}


});



policyLinks.forEach(link=>{


link.classList.remove(
"active"
);



if(
link.getAttribute("href")
===
"#"+current
){


link.classList.add(
"active"
);


}



});


}

);
/* ======================================================
   PART 3B
   ADVANCED POLICY FUNCTIONS
====================================================== */


/* ==========================
   POLICY ACCEPTANCE CHECK
========================== */


const acceptCheckbox =
document.getElementById(
    "acceptPolicy"
);


const downloadButton =
document.getElementById(
    "downloadPolicy"
);



if(downloadButton){


downloadButton.addEventListener(
"click",
function(){


if(
acceptCheckbox &&
!acceptCheckbox.checked
){


showMessage(
"Please accept the policies before downloading.",
"warning"
);


return;


}


/*

Download functionality placeholder.

Connect this with:
- PDF generator API
- Backend document service
- Cloud storage link

*/


showMessage(
"Preparing MedSynapse policy document...",
"success"
);



}

);

}



/* ==========================
   PRINT POLICY
========================== */


const printButton =
document.getElementById(
    "printPolicy"
);



if(printButton){


printButton.addEventListener(
"click",
()=>{


window.print();


}

);


}



/* ==========================
   NOTIFICATION SYSTEM
========================== */


function showMessage(
message,
type
){


const notification =
document.createElement(
"div"
);



notification.className =
"policy-notification";



notification.innerHTML =
`

${message}

`;



document.body.appendChild(
notification
);



setTimeout(()=>{


notification.classList.add(
"show"
);


},100);



setTimeout(()=>{


notification.classList.remove(
"show"
);



setTimeout(()=>{


notification.remove();


},500);



},3500);



}



/* ==========================
   READING PROGRESS BAR
========================== */


const progress =
document.createElement(
"div"
);


progress.className =
"reading-progress";


document.body.appendChild(
progress
);



window.addEventListener(
"scroll",
()=>{


const height =
document.documentElement.scrollHeight
-
document.documentElement.clientHeight;



const progressValue =
(
window.scrollY / height
) * 100;



progress.style.width =
progressValue + "%";



}

);



/* ==========================
   BACK TO TOP BUTTON
========================== */


const topButton =
document.createElement(
"button"
);


topButton.className =
"back-top";


topButton.innerHTML =
`
<i class="fas fa-arrow-up"></i>
`;



document.body.appendChild(
topButton
);



window.addEventListener(
"scroll",
()=>{


if(window.scrollY > 600){


topButton.classList.add(
"visible"
);


}

else{


topButton.classList.remove(
"visible"
);


}



});



topButton.addEventListener(
"click",
()=>{


window.scrollTo({

top:0,

behavior:"smooth"

});


});
/* ==========================
   POLICY ACCORDION
========================== */


const policyTitles =
document.querySelectorAll(
".policy-card h2"
);



policyTitles.forEach(title=>{


title.style.cursor="pointer";


title.addEventListener(
"click",
()=>{


const card =
title.parentElement;



card.classList.toggle(
"collapsed"
);



});


});



/* ==========================
   SAVE POLICY ACCEPTANCE
========================== */


const savedAcceptance =
localStorage.getItem(
"medsynapsePolicyAccepted"
);



if(
savedAcceptance === "true"
&& acceptCheckbox
){

acceptCheckbox.checked=true;

}



if(acceptCheckbox){


acceptCheckbox.addEventListener(
"change",
()=>{


if(
acceptCheckbox.checked
){


localStorage.setItem(
"medsynapsePolicyAccepted",
"true"
);



showMessage(
"Policy acceptance saved.",
"success"
);



}

else{


localStorage.removeItem(
"medsynapsePolicyAccepted"
);



}



});

}



/* ==========================
   MOBILE SIDEBAR BUTTON
========================== */


const sidebar =
document.querySelector(
".sidebar"
);



if(sidebar){


const mobileButton =
document.createElement(
"button"
);



mobileButton.className =
"mobile-policy-menu";



mobileButton.innerHTML =
`
<i class="fas fa-bars"></i>
 Policy Menu
`;



sidebar.parentNode.insertBefore(
mobileButton,
sidebar
);



mobileButton.addEventListener(
"click",
()=>{


sidebar.classList.toggle(
"open"
);


});


}



/* ==========================
   SECTION REVEAL OBSERVER
========================== */


const revealElements =
document.querySelectorAll(
".policy-card"
);



const observer =
new IntersectionObserver(
(entries)=>{


entries.forEach(
entry=>{


if(
entry.isIntersecting
){


entry.target.classList.add(
"revealed"
);



}


});


},
{

threshold:0.15

}

);



revealElements.forEach(
element=>{


observer.observe(
element
);


});



/* ==========================
   PAGE LOADING CONTROL
========================== */


window.addEventListener(
"load",
()=>{


document.body.classList.add(
"loaded"
);



});
