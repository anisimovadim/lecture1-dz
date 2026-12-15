const str = 'one.two.three.four.five';

function transformToObject(str) {
    if (typeof str !== 'string' || str.trim() === '') {
        return {};
    }

    const arrayStrs = str.split('.');

    let objectStrs = arrayStrs.reduceRight((acc, key) => {
        return { [key]: acc };
    }, {})

    return objectStrs;
}

console.log(transformToObject(str));
