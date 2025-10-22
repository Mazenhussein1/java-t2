function convertmony() {
    var dollar = document.getElementById("dollar").value;
    var result = document.getElementById("result");
    result.setAttribute("class","alert-danger mt-5 p-2")
    if (dollar == "") {
        result.innerHTML = "ENTER AMOUNT PLEASE";
        return false;
    }else if(dollar<0){
        result.innerHTML="ENTER POSITIVE AMOUNT"
        return false;
    }else if(dollar==0){
        result.innerHTML="ENTER MORE THAN ZERO"
        return false;
    }else{
        result.innerHTML=dollar*50;
        result.setAttribute("class","alert-success mt-5 p-2 ");
        return false;
    }
    
}