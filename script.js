function calculate(operand1, operator, operand2 ){
  if(operator === "+"){
    return operand1 + operand2;
  }else if(operator === "-"){
    return operand1 - operand2
  }else if(operator === "*"){
    return operand1 * operand2;
  }else if(operator === "/"){
    if(operand2 === 0){
      return "Number can not be divided by zero";
    }else{
      return operand1 / operand2;
    }
    
  }else{
    return "Invalid format";
  }
}

console.log(calculate(82, "+", 50));
console.log(calculate(147, "+", 39));
console.log(calculate(82, "-", 50));
console.log(calculate(147, "-", 39));
console.log(calculate(10, "*", 24));
console.log(calculate(13, "*", 31));
console.log(calculate(150, "/", 10));
console.log(calculate(64, "/", 2));