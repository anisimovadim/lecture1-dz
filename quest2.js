const str = 'one.two.three.four.five';

function transformToObject(str) {
    if (typeof str !== 'string' || str.trim() === '') {
        return {};
    }

    const arrayStrs = str.split('.');
    let objectStrs = {};
    let currentKey = objectStrs;

    for (let key of arrayStrs) {
        if ( currentKey[key] === undefined || currentKey[key] === null){
            currentKey[key] = {};
        }
        currentKey = currentKey[key];
    }

    return objectStrs;
}

console.log(transformToObject(str));
