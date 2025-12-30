const calculator = require('./calculator');

test('return the result from basic operations',() => {
    expect(calculator.add(3, 4)).toBe(7);
})

test('return the result from basic operations',() => {
    expect(calculator.subtract(3, 4)).toBe(-1);
})

test('return the result from basic operations',() => {
    expect(calculator.divide(3, 4)).toBe(3/4);
})

test('return the result from basic operations',() => {
    expect(calculator.multiply(3, 4)).toBe(12);
})