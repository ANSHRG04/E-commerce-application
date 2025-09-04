let bt=document.querySelector(".btn");

function scrollToTop() {
    window.scrollTo({
      top: 0,
      behavior: "smooth" // Smooth scroll
    });
  }

bt.onclick=scrollToTop;