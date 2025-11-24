function activateJavascript() {
  if(window.confirm("Do you want to activate Javascript Manipulation?")) {
    document.getElementById("greeting").style.color = "blue";
    document.getElementById("greeting").innerHTML =
      "Hello world this is an HTML file after Javascript Manipulation";
  } else {
    deActivateJavascript();
  }
}

function deActivateJavascript() {
  document.getElementById("greeting").style.color = "red";
  document.getElementById("greeting").innerHTML =
    "Hello world this is an HTML file before Javascript Manipulation";
}

function changeBackgroundColor() {
  var selected = window.prompt("Select a background color: lightblue, lightgreen, lightyellow, lightpink, lightgray");
  const colors = ["lightblue", "lightgreen", "lightyellow", "lightpink", "lightgray"];
  const randomColor = colors[selected ? colors.indexOf(selected) : Math.floor(Math.random() * colors.length)];
  document.body.style.backgroundColor = randomColor;
}


document.getElementById("item1").innerHTML = "Item One";
document.getElementById("item2").innerText = "Item Two";
document.getElementById("item3").innerHTML = "Item Three";
document.getElementById("item4").innerHTML = "Item Four";
// document.write("<h1>This is written using document.write()</h1>");
