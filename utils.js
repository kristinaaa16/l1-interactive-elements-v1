const OPERATORS = ['+', '-', '/', '*'];

const ERRORS = {
  operands: 'не хватает одного или нескольких операндов',
  operators: 'в выражении должны использоваться только операторы +, -, /, *',
  numbers: 'операнды могут быть только числами',
};

const isDigit = (char) => /^[0-9]$/.test(char);

export const validateEquation = (equation = '') => {
  const str = String(equation);
  const operatorIndex = [...str].findIndex((char) => OPERATORS.includes(char));

  if (operatorIndex === -1) {
    return ERRORS.operators;
  }

  const left = str.slice(0, operatorIndex);
  const right = str.slice(operatorIndex + 1);

  if (left.length === 0 || right.length === 0) {
    return ERRORS.operands;
  }

  if (!isDigit(left) || !isDigit(right)) {
    return ERRORS.numbers;
  }

  return '';
};

export const calcEquation = (equation = '') => {
  if (validateEquation(equation) !== '') {
    return '';
  }

  const a = Number(equation[0]);
  const operator = equation[1];
  const b = Number(equation[2]);

  const operations = {
    '+': () => a + b,
    '-': () => a - b,
    '*': () => a * b,
    '/': () => a / b,
  };

  return String(operations[operator]());
};
