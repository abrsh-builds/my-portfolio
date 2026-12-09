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

  if (isDeleting === false && currentWord.length < charIndex) {
    isDeleting = true;
  } else if (isDeleting === true && charIndex === 0) {
    isDeleting = false;
    wordsIndex = (wordsIndex + 1) % words.length;
  } else if (isDeleting === false) {
    let text = currentWord.substring(0, charIndex++);
    typingWords.textContent = text === "" ? "\u200B" : text; //zero width space to help me h2 elemnt preserve height when empty
  } else {
    let text = currentWord.substring(0, charIndex--);
    typingWords.textContent = text === "" ? "\u200B" : text; //zero width space to help me h2 elemnt preserve height when empty
  }

  const speed = isDeleting === false ? 115 : 45;

  setTimeout(wordsDisplay, speed);
}

wordsDisplay();

const progress = document.querySelectorAll(".progress");
window.addEventListener("scroll", () => {
  const header = document.querySelector("header");
  if (window.scrollY > 50) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
});

window.addEventListener("scroll", () => {
  const skillSection = document.getElementById("skills");
  const top = skillSection.getBoundingClientRect().top;
  if (top < window.innerHeight - 100) {
    progress.forEach((progress) => {
      progress.style.width = progress.dataset.width + "%";
    });
  } else {
    progress.forEach((progress) => {
      progress.style.width = "0%";
    });
  }
});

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
