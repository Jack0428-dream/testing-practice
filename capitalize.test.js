const capitalize = require('./capitalize');


test('return word with the first character capitalized', () => {
    expect(capitalize('kip')).toBe('Kip');
})