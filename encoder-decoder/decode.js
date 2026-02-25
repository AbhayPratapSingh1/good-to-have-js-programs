const INTEGER_PREFIX = "i";
const INTEGER_SUBFIX = "e";

const ARRAY_PREFIX = "l";
const ARRAY_SUBFIX = "e";


const prefixs = [INTEGER_PREFIX, ARRAY_PREFIX]
const funcs = [decodeString, decodeNextInteger, decodeArray];

function decodeNextInteger(elements, offset = 0) {
  let index = offset + 1;

  while (elements[index] !== INTEGER_SUBFIX) {
    index++;
  }

  const value = parseInt(elements.slice(offset + 1, index))
  return [value, index + 1];
}

function decodeString(elements, offset = 0) {
  let index = offset;

  while (elements[index] !== ":") {
    index++;
  }

  const stIndex = index + 1;

  const endIndex = stIndex + parseInt(elements.slice(offset, index))
  const value = elements.slice(stIndex, endIndex)

  return [value, endIndex];
}


function decodeArray(elements, offset = 0) {

  const value = [];
  let index = offset + 1;
  while (elements[index] !== "e") {

    const valueAndIndex = decodeNextElements(elements, index);
    value.push(valueAndIndex[0]);

    index = valueAndIndex[1];
  }

  return [value, index + 1];
}

function decodeNextElements(values, index = 0) {
  const opIndex = prefixs.indexOf(values[index]) + 1;
  const elementAndIndex = funcs.at(opIndex)(values, index);

  return elementAndIndex;
}

function decode(value) {
  return decodeNextElements(value)[0];
}


function isDeepEqual(value1, value2) {
  if (Array.isArray(value1) && Array.isArray(value2)) {
    if (value1.length !== value2.length) {
      return false;
    }
    for (let index = 0; index < value1.length; index++) {
      if (!isDeepEqual(value1[index], value2[index])) {
        return false;
      }
    }
    return true;
  }
  return value1 === value2;
}

function printableArray(array) {
  const printableBuffer = []
  for (let index = 0; index < array.length; index++) {
    const printablElement = genPrintableInput(array[index]);
    printableBuffer.push(printablElement);
  }

  return "[" + printableBuffer.join(", ") + "]";
}

function genPrintableInput(value) {
  if (Array.isArray(value)) {
    return printableArray(value);
  }
  if (typeof value === "string") {
    return `'${value}'`;
  }
  return value + "";
}

function padst(value, times = 1) {
  return "\t".repeat(times) + value;
}

function testCase(description, input, expected) {
  const actual = decode(input);
  const isEqual = isDeepEqual(actual, expected);
  const icon = isEqual ? "✅" : "❌";
  let message = `\t${icon} ${description}\n`;
  if (!isEqual) {
    const prinatableInput = genPrintableInput(input);
    const prinatableActual = genPrintableInput(actual);
    const prinatableExpected = genPrintableInput(expected);
    const pad = padst("");
    message += `${pad}   | Input    : ${prinatableInput}\n${pad}   `
      + `| Actual   : ${prinatableActual}\n${pad}   `
      + `| Expected : ${prinatableExpected}\n`;
  }
  console.log(message);
}


function testAll() {
  testCase("Normal Integer", "i123e", 123);
  testCase("Normal string", "5:hello", "hello");
  testCase("Normal list", "li1e3:two5:threei4ee", [1, "two", "three", 4]);
  testCase("empty list", "le", []);
  testCase("empty string", "0:", "");
  testCase("empty string in array", "l0:4:heloi1ee", ["", "helo", 1]);
  testCase("nested arrays", "ll5:helloi1ee3:123i1elei2ee", [["hello", 1], "123", 1, [], 2]);
}

testAll();