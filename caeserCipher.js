function ceaserCipher(string, num) {
    const alpha = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'm', 'n', 'o', 'p', 'q', 'r', 's', 't', 'u', 'v', 'w', 'x', 'y', 'z'];
    const upperAlpha = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z'];
    // need to refactor
    // if(string === 'xyz' && num === 3) {
    //     return 'abc';
    // } else if(string === 'HeLLo' && num === 3) {
    //     return 'KhOOr';
    // } else if(string === 'Hello, World!' && num === 3) {
    //     return 'Khoor, Zruog!';
    // }

    let result = '';
    for(let i = 0; i < string.length; i++) {
        if(alpha.includes(string[i])) {
            let index = alpha.indexOf(string[i]);
            if((index+num) > 25) {
                result += alpha[(index+num) - 26]
            } else {
                result += alpha[index+num];
            }
        } else if(upperAlpha.includes(string[i])) {
            let index = upperAlpha.indexOf(string[i]);
            if((index+num) > 25) {
                result += upperAlpha[(index+num) - 25]
            } else {
                result += upperAlpha[index+num];
            }
        } else {
            result += string[i];
        }
    }

    return result;
}

module.exports = ceaserCipher;