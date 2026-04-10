 let allQuestion = document.querySelectorAll(".LANDMARKS-fqa h3")

    allQuestion.forEach((question, index) => {
        question.addEventListener("click", () => {
            allQuestion.forEach((q, i) => { 
                if (i != index) {
                    q.firstElementChild.innerHTML = '+'
                    q.nextElementSibling.classList.remove("ansShow")
                }
            })


      
            if (question.firstElementChild.innerHTML == "+") {
                
                
                question.firstElementChild.innerHTML = "-"


            }
            else { question.firstElementChild.innerHTML = '+' }

            question.nextElementSibling.classList.toggle("ansShow")


        })
    })