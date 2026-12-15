const typingWords = document.querySelector("#typing");
const words = [
  "Front-End Web Developer",
  "Software Engineering Student",
  "JavaScript Programmer",
  "Future Full-Stack Developer",
];

let wordsIndex = 0;
let isDeleting = false;
let charIndex = 0;
function wordsDisplay() {
  const currentWord = words[wordsIndex];
  const speed = isDeleting === false ? 115 : 45;
  if (isDeleting === false && currentWord.length < charIndex) {
    isDeleting = true;
  } else if (isDeleting === true && charIndex === 0) {
    isDeleting = false;
    if (wordsIndex < words.length - 1) {
      wordsIndex++;
    } else {
      wordsIndex = 0;
    }
  } else if (isDeleting === false) {
    let text = currentWord.substring(0, charIndex++);
    typingWords.textContent = text === "" ? "\u200B" : text; //zero width space to help me h2 elemnt preserve height when empty
  } else {
    let text = currentWord.substring(0, charIndex--);
    typingWords.textContent = text === "" ? "\u200B" : text; //zero width space to help me h2 elemnt preserve height when empty
  }

  setTimeout(wordsDisplay, speed);
}

wordsDisplay();

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-links a");
window.addEventListener("scroll", () => {
  let current = "";
  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 150;
    if (scrollY >= sectionTop) {
      current = section.getAttribute("id");
    }
  });
  navLinks.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href") === "#" + current) {
      link.classList.add("active");
    }
  });
});
