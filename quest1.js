function summ(a){
    let sumTotal = a ?? 0;
    let resulText = a !== undefined ? `summ(${a})` : 'summ()';

    function step(b){
        if(b!==undefined){
            sumTotal += b;
            resulText += `(${b})`;
        }
        return step;
    }

    step.valueOf = () => sumTotal;
    step.toString = () => resulText;

    return step;
}


const test = summ(2)(3)(6);

console.log(String(test), "=", +test);
