document.getElementById("btn").addEventListener("click",()=>{
    let x=parseInt(document.getElementById("num").value);
    str=``;
    for(let i=1;i<=10;i++)
        {
        str +=`<li>${x} x ${i}= ${i*x}</li>`
        }
    document.getElementById("list").innerHTML=str;
});