function finalScore (omr) {
    if(typeof omr !== "object" || Array.isArray(omr)) {
        return "Invalid";
    }
    
    let total = 0;
    for(const key in omr) {
        total = total + omr[key];
    }
    
    if(total !== 100) {
        return "Invalid";
    }

    const right = omr.right;
    const wrong = omr.wrong;
    
    const result = Math.round(right - (wrong / 2));

    return result;
}

// const result = finalScore({ right: 67, wrong: 23, skip: 10 });
// const result = finalScore({ right: 80, wrong: 25, skip: 0 });
// const result = finalScore({ right: 50, wrong: 10, skip: 40 });
// const result = finalScore({ right: 30, wrong: 30, skip: 40 });
const result = finalScore({ right: 30, wrong: 30, skip: 39.99999999 });
// const result = finalScore('!@#');
// const result = finalScore(["Raj"]);
console.log(result);