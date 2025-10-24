document.getElementById("clk").addEventListener("click", () => {
  let a = parseInt(document.getElementById("num").value);
  let str = '';
  for (let i = 1; i <= a; i++) {
       str = '';
    for (let j = i; j<=a; j++) {
       str+= " ";
    }

     for (let k = 1; k <=i; k++) {
        str += "* ";
      }
    //    str += "<br>";
    console.log(str);
  }
  

  document.getElementById("list").innerHTML = str;
});
