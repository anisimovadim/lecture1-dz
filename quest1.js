function sum(a) {
    let sumTotal = a ?? 0;
    let resultText = a !== undefined ? `summ(${a})` : 'summ()';

    function step(b) {
        if(b !== undefined){
            sumTotal += b;
            resultText += `(${b})`;
        }
        return step;
    }

    step.valueOf = () => sumTotal;
    step.toString = () => resultText;

    return step;
}


const test = sum(2)(3)(5);

console.log(String(test), "=", +test);
