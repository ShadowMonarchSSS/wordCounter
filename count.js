const sentence = document.querySelector('.sentence')
const word = document.querySelector('.word')
const characters = document.querySelector('.characters')
const textElement = document.querySelector('.textElement')
let scount = 0
textElement.addEventListener('input',()=>{
   characters.innerHTML = textElement.value.length
   const text = textElement.value.trim();
   word.innerHTML = text === "" ? 0 : text.split(/\s+/).length;
    const sentences = text
    .split(/[.!?]+/)

  sentence.innerHTML = sentences.length;
})