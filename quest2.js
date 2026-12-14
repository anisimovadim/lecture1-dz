const str = 'one.two.three.four.five';
const arrayStrs = str.split('.');
let objectStrs = {};

function transformToObject() {
    let currentKey = objectStrs;

    for (let key of arrayStrs) {
        if ( currentKey[key] === undefined || currentKey[key] === null){
            currentKey[key] = {}
        }
        currentKey = currentKey[key];
    }

    console.log(objectStrs);
}

transformToObject();
