document.getElementById("reset-btn").addEventListener("click", function () {
    document.getElementById("num1").value = "";
    document.getElementById("num2").value = "";
    document.getElementById("result").textContent="";
});

document.getElementById("add-btn").addEventListener("click", async function(){
    let num1=document.getElementById("num1").value;
    let num2=document.getElementById("num2").value;
    let url=`http://localhost:3001/add?num1=${num1}&num2=${num2}`;
    let res=await fetch(url);
    document.getElementById("result").textContent=await res.text();
    
    

})
document.getElementById("sub-btn").addEventListener("click", async function(){
    let num1=document.getElementById("num1").value;
    let num2=document.getElementById("num2").value;
    let url=`http://localhost:3001/sub?num1=${num1}&num2=${num2}`;
    let res=await fetch(url);
    document.getElementById("result").textContent=await res.text();

})
document.getElementById("mul-btn").addEventListener("click", async function(){
    let num1=document.getElementById("num1").value;
    let num2=document.getElementById("num2").value;
    let url=`http://localhost:3001/mul?num1=${num1}&num2=${num2}`;
    let res=await fetch(url);
    document.getElementById("result").textContent=await res.text();

})
document.getElementById("div-btn").addEventListener("click", async function(){
    let num1=document.getElementById("num1").value;
    let num2=document.getElementById("num2").value;
    let url=`http://localhost:3001/div?num1=${num1}&num2=${num2}`;
    let res=await fetch(url);
    document.getElementById("result").textContent=await res.text();

})

