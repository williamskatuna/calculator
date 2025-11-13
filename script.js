let input = document.getElementById ('inputBox');
let buttons = document.querySelectorAll('button');

let string = "";
let arr = Array.from(buttons);
arr.forEach(button => {
   button.addEventListener('click', (e) =>{
     if(e.target.innerHTML == '='){
     
     try{
     let resultString = string
     
     .replace(/x/g, '*')
     .replace(/÷/g, '/');

     string = eval(resultString);
     input.value = string;

     } catch (err){
     input.value = "Error";
     string = "";
     }

   }

     else if(e.target.innerHTML == 'AC'){
     string = "";
     input.value = string;
     }

     else if(e.target.innerHTML =='DEL'){
     string = string.substring(0, string.length-1);
     input.value = string;
     }

     else if(['+', '-', 'x', '÷', '%'].includes(e.target.innerHTML)) {
     if(string === "" || isNaN(string[string.length - 1])) {
      return;
     }

   string += e.target.innerHTML;
   input.value = string;
   
     } else{
     string += e.target.innerHTML;
     input.value = string;
    
     }

   });

   });
