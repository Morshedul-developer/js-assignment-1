function validOtp(otp) {
    
    if(typeof otp !== "string") {
        return "Invalid";
    }

    if(otp.length === 8 && otp.startsWith("ph-")){
        return true;
    }
    else {
        return false;
    }
}

// const result = validOtp("ph-10985");
// const result = validOtp("ph-1234");
// const result = validOtp("abc-12345");
// const result = validOtp(["ph-10985"]);
const result = validOtp(12345678);
console.log(result);