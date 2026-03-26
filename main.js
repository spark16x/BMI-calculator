let form=document.querySelector('form'),
result=document.querySelector('.result');

function back() {
result.hidden = true;
form.hidden = false;
}

form.addEventListener('submit',(ev)=>{
  ev.preventDefault();
  
  let weightInput = document.querySelector('.w').value;
  let heightInput = document.querySelector('.h').value;

  let w = parseFloat(weightInput);
  let h = parseFloat(heightInput);

  if (isNaN(w) || isNaN(h) || w <= 0 || h <= 0) {
    alert("Please enter valid weight and height greater than zero.");
    return;
  }

  let bmi=w/(Math.pow(h/100,2)),remark,color;
  bmi=bmi.toFixed(2);
  
  if (bmi < 18.5) {
    remark="You're underweight";
    color='yellow';
  } else if (bmi >= 18.5 && bmi < 25) {
    remark= "You're normal";
    color='green';
  } else if (bmi >= 25 && bmi < 30) {
    remark="You're Overweight";
    color='orange';
  } else {
    remark="You're Obese";
    color='red';
  }

result.innerHTML = '';

const weightDiv = document.createElement('div');
weightDiv.className = 'wegth';
weightDiv.textContent = `Weight: ${w} kg`;

const heightDiv = document.createElement('div');
heightDiv.className = 'heigth';
heightDiv.textContent = `Height: ${h} cm`;

const bmiDiv = document.createElement('div');
bmiDiv.className = 'BMi';
bmiDiv.textContent = `BMI: ${bmi}`;

const remarkDiv = document.createElement('div');
remarkDiv.className = 'remark';
remarkDiv.style.color = color;
remarkDiv.textContent = `Remark: ${remark}`;

const backBtn = document.createElement('button');
backBtn.textContent = 'Back';
backBtn.onclick = back;

result.appendChild(weightDiv);
result.appendChild(heightDiv);
result.appendChild(bmiDiv);
result.appendChild(remarkDiv);
result.appendChild(backBtn);

  result.hidden=false;
  form.hidden=true;
  console.log(bmi)
  
})
