const INTEGER_PREFIX = "i";
const INTEGER_SUBFIX = "e";

const ARRAY_PREFIX = "l";
const ARRAY_SUBFIX = "e";

function encodeInteger(value) {
  return `${INTEGER_PREFIX}${value}${INTEGER_SUBFIX}`;
}
function encodeString(value) {
  return `${value.length}:${value}`;
}

function encodeArray(array) {
  const encodedMessage = [ARRAY_PREFIX];

  for (let index = 0; index < array.length; index++) {
    encodedMessage.push(encode(array[index]));
  }

  encodedMessage.push(ARRAY_SUBFIX);
  return encodedMessage.join("");
}

function encode(value) {
  if (typeof value === "number") {
    return encodeInteger(value);
  }
  if (typeof value === "string") {
    return encodeString(value);
  }
  return encodeArray(value);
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

function testCase(description, input, expected) {
  const actual = encode(input);
  const isEqual = isDeepEqual(actual, expected);
  const icon = isEqual ? "✅" : "❌";
  let message = `\t${icon} ${description}\n`;
  if (!isEqual) {
    const prinatableInput = genPrintableInput(input);
    message += `\t   | Input    : ${prinatableInput}\n\t   `
      + `| Actual   : ${actual}\n\t   `
      + `| Expected : ${expected}\n`;
  }
  console.log(message);
}

function testAll() {
  testCase("Normal Integer", 123, "i123e");
  testCase("Normal string", "hello", "5:hello");
  testCase("Normal list", [1, "two", "three", 4], "li1e3:two5:threei4ee");
  testCase("empty list", [], "le");
  testCase("empty string", "", "0:");
  testCase("empty string in array", ["", "helo", 1], "l0:4:heloi1ee");
  testCase("nested arrays", [["hello", 1], "123", 1, [], 2], "ll5:helloi1ee3:123i1elei2ee");
}

testAll();