document.addEventListener('DOMContentLoaded',function(event){
  // array with texts to type in typewriter
  var dataText = [ "See available courses.", "and become a champion.", "programming."];
  
  // type one text in the typwriter
  // keeps calling itself until the text is finished
  function typeWriter(text, i, fnCallback) {
    // chekc if text isn't finished yet
    if (i < (text.length)) {
      // add next character to h1
     document.getElementById("Desc").innerHTML = text.substring(0, i+1) +'<span aria-hidden="true"></span>';

      // wait for a while and call this function again for next character
      setTimeout(function() {
        typeWriter(text, i + 1, fnCallback)
      }, 100);
    }
    // text finished, call callback if there is a callback function
    else if (typeof fnCallback == 'function') {
      // call callback after timeout
      setTimeout(fnCallback, 700);
    }
  }
  // start a typewriter animation for a text in the dataText array
   function StartTextAnimation(i) {
     if (typeof dataText[i] == 'undefined'){
        setTimeout(function() {
          StartTextAnimation(0);
        }, 20000);
     }
     // check if dataText[i] exists
    if (i < dataText[i].length) {
      // text exists! start typewriter animation
     typeWriter(dataText[i], 0, function(){
       // after callback (and whole text has been animated), start next text
       StartTextAnimation(i + 1);
     });
    }
  }
  // start the text animation
  StartTextAnimation(0);
});


const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
});

const hiddenElements = document.querySelectorAll(
    ".Banner, .Banner1, .Banner2, .review, .Main-text, .photo, .graphic"
);

hiddenElements.forEach(el => {
    el.classList.add("hidden");
    observer.observe(el);
});



const container = document.querySelector(".container");
const mask = document.getElementById("mask");

let isDragging = false;

container.addEventListener("mousedown", (e) => {
  isDragging = true;
  mask.style.transition = "none";
  moveMask(e);
});

container.addEventListener("mousemove", (e) => {
  if (isDragging) {
    moveMask(e);
  }
});

container.addEventListener("mouseup", (e) => {
  isDragging = false;
});

container.addEventListener("mouseleave", (e) => {
  isDragging = false;
});

const moveMask = (e) => {
  const rect = container.getBoundingClientRect();
  let offsetX = e.clientX - rect.left;
  offsetX = Math.max(0, Math.min(offsetX, rect.width));
  const perc = (offsetX / rect.width) * 100;
  mask.style.width = `${perc}%`;
};

mask.style.width = "50%";

