let buttons = document.querySelectorAll(".button")
console.log(buttons)
let display = document.getElementById("display")
let equals = document.getElementById("equals")
let prevNum = ""
let currentNum =""
let operator = ""


 buttons.forEach(function(button){
    button.addEventListener("click", function(){

        
        if(!isNaN(Number(button.textContent)) || button.textContent.trim() == "."){
           
            currentNum += button.textContent.trim()
            
            display.textContent += button.textContent.trim()
            console.log(currentNum)

        }
        if(button.textContent.trim() == "+" || button.textContent.trim() == "-" || button.textContent.trim() == "X" || button.textContent.trim() == "/"){
            operator = button.textContent.trim()
            prevNum = currentNum
            currentNum = ""
            display.textContent = operator
            console.log("prev num is now", prevNum, "operastor is ", operator)
        }
        if(button.textContent.trim() == "="){
            console.log("you clicked equals to ohh")
            
            if(operator.trim() == "+"){
                ans = Number(prevNum) + Number(currentNum)
                }
            else if(operator.trim() == "-"){
                ans = Number(prevNum) - Number(currentNum)
                }
            else if(operator.trim() == "X"){
                ans = Number(prevNum) * Number(currentNum)
                }
            else if(operator.trim() == "/"){
                ans = Number(prevNum) / Number(currentNum)
                }
            else{
                console.log("idk")
            }
            display.textContent=ans
            currentNum = ans
            
        }
        if(button.textContent.trim() == "C"){
            display.textContent = ""
            prevNum = ""
            currentNum = ""
            operator = ""

        }
    })})

function add(a,b){
    ans = a+b
    return ans
}
function minus(a,b){
    ans = a-b
    return ans
}


// buttons.forEach(function(button){
//     button.addEventListener("click", function(){
//         console.log("you clicked", button.textContent)
//         if (button.textContent == num){
//             console.log("oh wow correct")
//             result.textContent = "oh wow, correct, unfortunately, there's no next stage, i lied"

//         }
//         else{
//             console.log("wrong!")
//             result.textContent = "wrong!!!!!"
//         }
//     })
// })