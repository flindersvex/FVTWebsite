const subtitle = document.getElementById("changingSubtitle");
const words = ["first", "only", "best"];
let wordIndex = 0;

subtitle.addEventListener("click", () => {
  wordIndex = (wordIndex + 1) % words.length;
  subtitle.textContent = words[wordIndex];
});
