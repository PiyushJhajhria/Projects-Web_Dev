const form = document.querySelector('form')
// this usecase will give you empty
// const height = parseInt(document.querySelector('#height').value)


form.addEventListener('submit', function (e) {
    e.preventDefault()  // server ko submit nahin karna hai
    const height = parseInt(document.querySelector('#height').value)//string ko num me
    const weight = parseInt(document.querySelector('#weight').value)

    if (height === '' || height < 0 || isNaN(height)) {
        results.innerHTML = `please give a valid height ${height}`;
    }
    else if (weight === '' || weight < 0 || isNaN(weight)) {
        results.innerHTML = `please give a valid height ${weight}`;
    }
    else {
        const bmi = (weight / ((height * height) / 10000)).toFixed(2);
        //show results
        results.innerHTML = `<span>${bmi}</span>`
    }
});