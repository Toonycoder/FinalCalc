function calculate() {
  const current = parseFloat(currentGrade.value);
  const weight = parseFloat(finalWeight.value)/100;
  const desired = parseFloat(desiredGrade.value);
  const result = document.getElementById("result");

  if(isNaN(current)||isNaN(weight)||isNaN(desired)||weight<=0||weight>=1){
    result.textContent="Please enter valid numbers.";
    result.className="result red";
    result.classList.remove("hidden");
    return;
  }

  const needed = (desired - current*(1-weight))/weight;
  const percent = Math.round(needed*100)/100;

  let color="green";
  if(percent>100) color="red";
  else if(percent>90) color="yellow";

  result.className=`result ${color}`;
  result.textContent=percent<=0?"You already passed 🎉":`You need at least ${percent}% on your final.`;
  result.classList.remove("hidden");
}

function resetCalc(){
  currentGrade.value="";
  finalWeight.value="";
  desiredGrade.value="";
  document.getElementById("result").classList.add("hidden");
}
