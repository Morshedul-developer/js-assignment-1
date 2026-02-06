function gonoVote(array) {

    if(!Array.isArray(array)) {
        return "Invalid";
    }

    let haVote = 0;
    let naVote = 0;
    for(const item of array) {
        if(item === "ha") {
            haVote++;
        }
        else {
            naVote++;
        }
    }
    
    if(haVote > naVote) {
        return true;
    }
    else if(haVote === naVote) {
        return "equal";
    }
    else {
        return false;
    }
}

const result = gonoVote(["ha", "na", "ha", "na"]);
// const result = gonoVote(["ha", "na", "na"]);
// const result = gonoVote(["ha", "ha", "ha", "na"]);
// const result = gonoVote("ha, na");
// const result = gonoVote(12345);
// const result = gonoVote();
console.log(result);