let fn1=(num)=>{
    document.getElementById("output").value+=num;
}

let equalsf=()=>{
   let data=document.getElementById("output").value;
   document.getElementById("output").value=eval(data);
}

let clrscr=()=>{
    document.querySelector("input").value="";
}

let bckspc=()=>{
    let val=document.querySelector("input").value;

    document.querySelector("input").value=val.substring(0,val.length-1);
}