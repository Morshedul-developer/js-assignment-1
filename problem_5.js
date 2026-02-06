function  analyzeText(str) {
    
    if(typeof str !== "string" || str.length === 0) {
        return "Invalid";
    }

    const words = str.split(" ");
    let longwords = "";
    for(const word of words) {
        if(longwords.length < word.length) {
            longwords = word;
        }
    }

    const token = words.join("").length;
    
    return {
        longwords,
        token
    };
}

// const result = analyzeText("I am a little honest person");
// const result = analyzeText("Hello world");
// const result = analyzeText("Keep coding keep shining");
// const result = analyzeText(12345);
// const result = analyzeText("Programming is fun");
// const result = analyzeText("A quick brown fox");
const result = analyzeText("");
// const result = analyzeText();
console.log(result);