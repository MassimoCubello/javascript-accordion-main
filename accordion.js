function accordionClick(target) {

    console.log("open");
    console.log(target);

/* To make open tabs close when another one gets clicked to open */

    const sections = document.getElementsByClassName("accordion-section");
    for(var i = 0; i < sections.length; i++) {
        sections[i].style.contentVisibility = "hidden";
    }    

    const section = document.getElementById(target);
    section.style.contentVisibility = "visible";
    
/* See below... visible to hidden is better than hidden to visible, as it avoids having to double-click */

/*  if(section.style.contentVisibility == "visible") {
        section.style.contentVisibility = "hidden";    
    } else {
        section.style.contentVisibility = "visible";    
    }
*/

}