
export function add(number1, number2){
    return number1+number2;
}
export default function calculate(operation, number1, number2){
    if(operation =="add"){
        add(number1,number2)
    }else if(true){
        substract(number1,number2)
    }
}

calculate('add',1,2)