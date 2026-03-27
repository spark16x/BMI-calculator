const form = document.querySelector('form'),
    result = document.querySelector('.result'),
    wInput = document.querySelector('.w'),
    hInput = document.querySelector('.h'),
    wResult = document.querySelector('.w-val'),
    hResult = document.querySelector('.h-val'),
    bmiResult = document.querySelector('.bmi-val'),
    remarkResult = document.querySelector('.remark-val'),
    backBtn = document.querySelector('#back-btn');

backBtn.addEventListener('click', () => {
    result.hidden = true;
    form.hidden = false;
});

form.addEventListener('submit', (ev) => {
    ev.preventDefault();

    let w = wInput.value,
        h = hInput.value,
        bmi = w / (Math.pow(h / 100, 2)), remark, color;
    bmi = bmi.toFixed(2);

    if (bmi <= 18.5) {
        remark = "You're underweight";
        color = 'yellow';
    } else if (bmi >= 18.5 && bmi <= 24.9) {
        remark = "You're normal";
        color = 'green';
    } else if (bmi >= 25 && bmi <= 29.9) {
        remark = "You're overweight";
        color = 'orange';
    } else {
        remark = "You're obese";
        color = 'red';
    }

    wResult.textContent = w;
    hResult.textContent = h;
    bmiResult.textContent = bmi;
    remarkResult.textContent = remark;
    remarkResult.parentElement.style.color = color;

    result.hidden = false;
    form.hidden = true;
    console.log(bmi)
})
