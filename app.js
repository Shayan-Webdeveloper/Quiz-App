let ques = [
     {
          question: 'Which is the largest animal in the world?',
          answers: [
               {text: 'Shark', correct: false},
               {text: 'Blue Whale', correct: true},
               {text: 'Elephant', correct: false},
               {text: 'Giraffe', correct: false},
          ]
     },
     {
          question: 'Which is the smallest country in the world?',
          answers: [
               {text: 'Vatican City', correct: true},
               {text: 'Bhutan', correct: false},
               {text: 'Nepal', correct: false},
               {text: 'Sri Lanka', correct: false},
          ]
     },
     {
          question: 'Which is the largest desert in the world?',
          answers: [
               {text: 'Kalahari', correct: false},
               {text: 'Gobi', correct: false},
               {text: 'Sahara', correct: false},
               {text: 'Antarctica', correct: true},
          ]
     },{
          question: 'Which is the smallest continent in the world?',
          answers: [
               {text: 'Asia', correct: false},
               {text: 'Austrailia', correct: true},
               {text: 'Arctic', correct: false},
               {text: 'Africa', correct: false},
          ]
     }
]
let quesElement = document.getElementById("question")
let ansbtn = document.getElementById("answer-btns")
let nextbtn = document.getElementById("next-btn")
let currQuesind = 0;
let percent = 0;

function startQuiz() {
     currQuesind = 0;
     percent = 0;
     nextbtn.textContent = 'Next'
     showQues()
}
function showQues() {
     resetState()
     let currQues = ques[currQuesind]
     let quesNo = currQuesind + 1;
     quesElement.innerHTML = quesNo + "." + currQues.question;
     currQues.answers.forEach(answer => {
          let btn = document.createElement("button");
          btn.innerHTML = answer.text;
          btn.classList.add("btn")
          ansbtn.appendChild(btn)
          if (answer.correct) {
               btn.dataset.correct = answer.correct
          }
          btn.addEventListener("click", selectAns)
     })
}



function resetState() {
     nextbtn.style.display = "none"
     while(ansbtn.firstChild) {
          ansbtn.removeChild(ansbtn.firstChild);
     }
}

function selectAns(e) {
     let selectedbtn = e.target;
     let isCorrect = selectedbtn.dataset.correct === "true";
     if (isCorrect){
          selectedbtn.classList.add("correct");
          percent++
     }
     else {
          selectedbtn.classList.add("incorrect")
     }
     Array.from(ansbtn.children).forEach(button => {
          if (button.dataset.correct === "true"){
               button.classList.add("correct")
          }
          button.disabled = true;

     })
     nextbtn.style.display = "block"
}

function showPercent() {
     resetState();
     quesElement.innerHTML = `You scored ${percent} out of ${ques.length}!`;
     nextbtn.innerHTML = "Play Again"
     nextbtn.style.display = 'block'
}

function handleNextBtn() {
     currQuesind++;
     if(currQuesind < ques.length) {
          showQues();
     }
     else {
          showPercent()
     }
}

nextbtn.addEventListener("click", ()=>{
     if(currQuesind < ques.length){
          handleNextBtn()
     }
     else{
          startQuiz()
     }
})

startQuiz()