const scrollndicator = document.getElementById("scrollIndicator");

const totalScrollHeight = document.body.scrollHeight - window.innerHeight;

function updateScrollIndicator(){
  const scrollPercentage = (window.scrollY/totalScrollHeight) * 100;
  scrollndicator.style.width = scrollPercentage + "%";
}

window.addEventListener("scroll", updateScrollIndicator);
updateScrollIndicator();