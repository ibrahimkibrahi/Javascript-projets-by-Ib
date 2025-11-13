const input = document.getElementById('lbsInput');
const selection = document.querySelector("#WeightConverter")
document.getElementById('output').style.visibility = 'hidden'

selection.addEventListener('click',function(e){
    if(e.target.value === "Pounds"){
    input.setAttribute('placeholder', 'Enter Pounds')
    input.addEventListener('input',function(e){
    document.getElementById('output').style.visibility = 'visible'
    let lbs = e.target.value
    document.getElementById('gramsOutput').innerHTML = Math.floor(lbs/0.0022046);
    document.getElementById('gramsOutput').style.paddingLeft = '5px'
    document.getElementById('kgOutput').innerHTML = Math.floor(lbs/2.2046);
    document.getElementById('kgOutput').style.paddingLeft = '5px'
    document.getElementById('ozOutput').innerHTML = lbs*16;
    document.getElementById('ozOutput').style.paddingLeft = '5px'
})
    }else if(e.target.value === "Grams"){
    input.setAttribute('placeholder', 'Enter Grams')
    const changeInput = document.querySelector('.card-block-1 h4')
    changeInput.innerHTML = 'Pounds'

    input.addEventListener('input',function(e){
    let output = document.getElementById('output');
    output.style.visibility = 'visible'
    let lbs = e.target.value

    document.getElementById('gramsOutput').innerHTML = Math.floor(lbs * 0.0022046);
    document.getElementById('gramsOutput').style.paddingLeft = '5px'
    document.getElementById('kgOutput').innerHTML = Math.floor(lbs * 0.0022046 /2.2046);
    document.getElementById('kgOutput').style.paddingLeft = '5px'
    document.getElementById('ozOutput').innerHTML = lbs * 0.0022046 *16;
    document.getElementById('ozOutput').style.paddingLeft = '5px'
})
    }else if(e.target.value === 'Kilograms'){
    input.setAttribute('placeholder', 'Enter Kilograms')
    const changeInput1 = document.querySelector('.card-block-1 h4')
    changeInput1.innerHTML = 'Pounds'
    const changeInput = document.querySelector('.card-block-2 h4')
    changeInput.innerHTML = 'Grams'

    input.addEventListener('input',function(e){
    let output = document.getElementById('output');
    output.style.visibility = 'visible'
    let lbs = e.target.value

    document.getElementById('gramsOutput').innerHTML = Math.floor(lbs * 2.2046/0.0022046);
    document.getElementById('gramsOutput').style.paddingLeft = '5px'
    document.getElementById('kgOutput').innerHTML = Math.floor(lbs * 2.2046);
    document.getElementById('kgOutput').style.paddingLeft = '5px'
    document.getElementById('ozOutput').innerHTML = lbs * 2.2046 * 16;
    document.getElementById('ozOutput').style.paddingLeft = '5px'
})
    }else if(e.target.value === 'Ounces') {
        input.setAttribute('placeholder', 'Enter Ounces')
    const changeInput1 = document.querySelector('.card-block-1 h4')
    changeInput1.innerHTML = 'Pounds'
    const changeInput2 = document.querySelector('.card-block-2 h4')
    changeInput2.innerHTML = 'Grams'
    const changeInput3 = document.querySelector('.card-block-3 h4')
    changeInput3.innerHTML = 'Kilograms'

    input.addEventListener('input',function(e){
    let output = document.getElementById('output');
    output.style.visibility = 'visible'
    let lbs = e.target.value
    document.getElementById('gramsOutput').innerHTML = Math.floor(lbs/16 *0.0022046);
    document.getElementById('gramsOutput').style.paddingLeft = '5px'
    document.getElementById('kgOutput').innerHTML = Math.floor(lbs/16 * 2.2046);
    document.getElementById('kgOutput').style.paddingLeft = '5px'
    document.getElementById('ozOutput').innerHTML = lbs/16;
    document.getElementById('ozOutput').style.paddingLeft = '5px'
})
    }else{
    let output = document.getElementById('output');
    output.style.visibility = 'hidden'
    }
})

