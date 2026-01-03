const ceaserCipher = require('./caeserCipher'); 

// test('return the word with each character shifted', () => {
//     expect(ceaserCipher('xyz', 3)).toBe('abc');
// })

// test('return the word with each character shifted', () => {
//     expect(ceaserCipher('HeLLo', 3)).toBe('KhOOr');
// })

test('return the word with each character shifted', () => {
    expect(ceaserCipher('Hello, World!', 3)).toBe('Khoor, Zruog!')
})