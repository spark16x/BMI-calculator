const form = document.querySelector('form');
const result = document.querySelector('.result');
const wInput = document.querySelector('.w');
const hInput = document.querySelector('.h');

// Cache result display elements
const wDisplay = document.querySelector('.wegth');
const hDisplay = document.querySelector('.heigth');
const bmiDisplay = document.querySelector('.BMi');
const remarkDisplay = document.querySelector('.remark');
const backBtn = result.querySelector('button');

function back() {
  result.hidden = true;
  form.hidden = false;
}

backBtn.addEventListener('click', back);

form.addEventListener('submit', (ev) => {
  ev.preventDefault();

  const w = wInput.value;
  const h = hInput.value;
  let bmi = w / (Math.pow(h / 100, 2));
  let remark;
  let color;
  bmi = bmi.toFixed(2);

  if (bmi <= 18.5) {
    remark = 'Your underweigt';
    color = 'yellow';
  } else if (bmi >= 18.5 && bmi <= 24.9) {
    remark = 'Your normal';
    color = 'green';
  } else if (bmi >= 25 && bmi <= 29.9) {
    remark = 'Your Overweigt';
    color = 'orange';
  } else {
    remark = 'Your Obesity';
    color = 'red';
  }

  // Securely update the DOM using textContent
  wDisplay.textContent = `Wegth : ${w} kg`;
  hDisplay.textContent = `Height: ${h} cm`;
  bmiDisplay.textContent = `BMI: ${bmi}`;
  remarkDisplay.textContent = `Remark: ${remark}`;
  remarkDisplay.style.color = color;

  result.hidden = false;
  form.hidden = true;
  console.log(bmi);
});
