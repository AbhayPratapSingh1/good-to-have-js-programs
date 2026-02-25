// ///////////////////////////////////////////////////////
// GRID PRINTING FUNCTIONS
// ///////////////////////////////////////////////////////

const GRID_GEN_SIZE = 5;
const BG_CHAR = " ";
const SEPERATOR_COL_CHAR = " ";
const SEPERATOR_ROW_CHAR = " ";

function formatedCharacter(char) {
  const charAsString = char + "";
  const spacesCount = GRID_GEN_SIZE - charAsString.length;

  const startSpaceCount = Math.floor(spacesCount / 2);
  const charWithSpace = BG_CHAR.repeat(startSpaceCount);

  let word = charWithSpace + charAsString + charWithSpace;
  word += spacesCount % 2 === 0 ? "" : " ";

  return word;
}

function generateLine(count, mainChar = SEPERATOR_ROW_CHAR) {
  let line = mainChar;
  if (count < 2) {
    line += mainChar;
    return line.slice(0, count);
  }

  line += mainChar.repeat(count - 2);
  line += mainChar;
  return line;
}

function createRows(row) {
  const line = [];
  for (let col = 0; col < row.length; col++) {
    line.push(formatedCharacter(row[col]));
  }

  return line.join(SEPERATOR_COL_CHAR);
}

function genPrintingGrid(grid) {
  const lines = [];

  const totalWidth = grid[0].length * (GRID_GEN_SIZE + 1) - 1;

  const dashLine = generateLine(totalWidth);
  const bgLine = generateLine(totalWidth, BG_CHAR);
  const bgLinesLen = (GRID_GEN_SIZE - 3) / 2;


  for (let row = 0; row < grid.length; row++) {

    for (let bgLineCount = 0; bgLineCount < bgLinesLen; bgLineCount++) {
      lines.push(bgLine)
    }
    lines.push(createRows(grid[row]));
    for (let bgLineCount = 0; bgLineCount < bgLinesLen; bgLineCount++) {
      lines.push(bgLine)
    }
  }
  lines.push(dashLine)
  return lines;
}

// ///////////////////////////////////////////////////////
// MERGE ARRAY FUNCTIONS
// ///////////////////////////////////////////////////////

const HII_ICON = "✌🏻"
const CORRECT = "✳️"
const INCORRECT = "‼️"
const ICON_GAP = 20;

function mergeLineAtPos(line1, line2, pos) {
  const lineArray = [line1, line2];
  const merged = lineArray[pos] + lineArray[(pos + 1) % 2];
  return merged;
}

function addToArray(mainArray = [], array) {
  for (let index = 0; index < array.length; index++) {
    mainArray.push(array[index]);
  }
  return mainArray
}

function arrayConcat(array1, array2) {
  let merged = [];
  merged = addToArray(merged, array1);
  merged = addToArray(merged, array2);
  return merged;
}

function mergeArrayWithSpace(array, size, pos = 0) {
  const spacedLine = " ".repeat(size);
  const merged = []
  for (let index = 0; index < array.length; index++) {
    const line = mergeLineAtPos(array[index], spacedLine, pos);
    merged.push(line)
  }
  return merged
}

function generateGapedList(rows, lineSize) {
  const lines = [];
  const line = " ".repeat(lineSize);
  for (let index = 0; index < rows; index++) {
    lines.push(line);
  }
  return lines;
}

function mergeRightCenter(array1, array2) {
  const len1 = array1.length;
  const len2 = array2.length;
  const firstArrPos = len1 > len2 ? 0 : 1;
  const size = array1[0].length;

  const smallArr = len1 > len2 ? array2 : array1;
  const largeArr = len1 > len2 ? array1 : array2;

  const offset = Math.floor(Math.abs(len1 - len2) / 2);

  let merged = mergeArrayWithSpace(largeArr.slice(0, offset), size, firstArrPos);

  const equalMerged = mergeRightEqual(largeArr.slice(offset, offset + smallArr.length), smallArr, firstArrPos);
  merged = arrayConcat(merged, equalMerged);

  const endMerged = mergeArrayWithSpace(largeArr.slice(offset + smallArr.length, largeArr.length), size, firstArrPos);

  return arrayConcat(merged, endMerged);

}

function mergeRightEqual(array1, array2, firstArrPos = 0) {
  const merged = [];
  for (let index = 0; index < array1.length; index++) {
    const line = mergeLineAtPos(array1[index], array2[index], firstArrPos);
    merged.push(line);
  }
  return merged;
}

// ///////////////////////////////////////////////////////
// GREETING ARRAGE GEN AND ADDER
// ///////////////////////////////////////////////////////

function getPoster(type) {
  switch (type) {
    case "hii":
      return generateHiiMessage(HII_ICON);
    case "win":
      return generateWinMessage(CORRECT);
    case "lose":
      return generateLoseMessage(INCORRECT);
    default:
      return [];
  }
}

function generateWinMessage(icon = CORRECT) {
  const DS = icon;
  const arrayGap = generateGapedList(7, ICON_GAP);
  const array =
    [
      [`${DS}${DS}        ${DS}${DS}   ${DS}${DS}${DS}${DS}${DS}${DS}  ${DS}${DS}${DS}    ${DS}${DS}   ${DS}${DS}`],
      [`${DS}${DS}        ${DS}${DS}     ${DS}${DS}    ${DS}${DS}${DS}${DS}   ${DS}${DS}   ${DS}${DS}`],
      [`${DS}${DS}   ${DS}${DS}   ${DS}${DS}     ${DS}${DS}    ${DS}${DS} ${DS}${DS}  ${DS}${DS}   ${DS}${DS}`],
      [`${DS}${DS}  ${DS}${DS}${DS}${DS}  ${DS}${DS}     ${DS}${DS}    ${DS}${DS}  ${DS}${DS} ${DS}${DS}   ${DS}${DS}`],
      [`${DS}${DS} ${DS}${DS}  ${DS}${DS} ${DS}${DS}     ${DS}${DS}    ${DS}${DS}   ${DS}${DS}${DS}${DS} `],
      [`${DS}${DS}${DS}${DS}    ${DS}${DS}${DS}${DS}   ${DS}${DS}${DS}${DS}${DS}${DS}  ${DS}${DS}    ${DS}${DS}${DS}   ${DS}${DS}`],
    ]
  return mergeRightCenter(arrayGap, array);
}

function generateLoseMessage(icon = HII_ICON) {
  const DS = icon;
  const arrayGap = generateGapedList(7, ICON_GAP);
  const array = [
    [` ${DS}${DS}       ${DS}${DS}${DS}${DS}${DS}${DS}${DS}${DS}     ${DS}${DS}${DS}${DS}${DS}${DS}${DS}     ${DS}${DS}${DS}${DS}${DS}${DS}${DS}    ${DS}${DS}`],
    [` ${DS}${DS}       ${DS}${DS}    ${DS}${DS}     ${DS}${DS}          ${DS}${DS}         ${DS}${DS}`],
    [` ${DS}${DS}       ${DS}${DS}    ${DS}${DS}     ${DS}${DS}${DS}${DS}${DS}${DS}${DS}     ${DS}${DS}${DS}${DS}${DS}      ${DS}${DS}`],
    [` ${DS}${DS}       ${DS}${DS}    ${DS}${DS}          ${DS}${DS}     ${DS}${DS}        `],
    [` ${DS}${DS}${DS}${DS}${DS}${DS}${DS}  ${DS}${DS}${DS}${DS}${DS}${DS}${DS}${DS}     ${DS}${DS}${DS}${DS}${DS}${DS}${DS}     ${DS}${DS}${DS}${DS}${DS}${DS}${DS}${DS}   ${DS}${DS}`],
  ]
  return mergeRightCenter(arrayGap, array);
}

function generateHiiMessage(icon = HII_ICON) {
  const DS = icon;
  const arrayGap = generateGapedList(7, ICON_GAP);
  const array = [
    [`${DS}${DS}   ${DS}${DS}  ${DS}${DS}${DS}${DS}${DS}${DS}  ${DS}${DS}${DS}${DS}${DS}${DS}    ${DS}${DS}`],
    [`${DS}${DS}   ${DS}${DS}    ${DS}${DS}      ${DS}${DS}      ${DS}${DS}`],
    [`${DS}${DS}${DS}${DS}${DS}${DS}${DS}    ${DS}${DS}      ${DS}${DS}      ${DS}${DS} `],
    [`${DS}${DS}   ${DS}${DS}    ${DS}${DS}      ${DS}${DS}      `],
    [`${DS}${DS}   ${DS}${DS}  ${DS}${DS}${DS}${DS}${DS}${DS}  ${DS}${DS}${DS}${DS}${DS}${DS}    ${DS}${DS}`],
  ]
  return mergeRightCenter(arrayGap, array);
}

// ///////////////////////////////////////////////////////
// GRID MARKER
// ///////////////////////////////////////////////////////

const GRID_MARKER = "ABCDEFGHIJKLMNOP";

function gridMarker(grid) {
  const line1 = [];
  line1.push(" ");
  for (let index = 0; index < grid[0].length; index++) {
    line1.push("" + (index + 1));
  }

  for (let index = 0; index < grid.length; index++) {
    grid[index].unshift(GRID_MARKER[index] + "  ");

  }
  grid.unshift(line1);
  // const rowMarkMerged = mergeRightEqual(rowsMarks, grid);
  return grid
}

// ///////////////////////////////////////////////////////
// INITIALISE ORIENTed FUNCTIONS
// ///////////////////////////////////////////////////////

function genGridOf(cols, rows) {
  const grid = [];

  for (let row = 0; row < rows; row++) {
    const eachRow = []
    for (let col = 0; col < cols; col++) {
      eachRow.push(" ");
    }
    grid.push(eachRow)
  }
  return grid;
}

function showGrid(grid, message = []) {
  const markedGrid = gridMarker(grid)

  const girdPrint = genPrintingGrid(markedGrid);
  let finalOutput = mergeRightCenter(girdPrint, message)
  console.log(finalOutput.join("\n"));
}

function handleInput(grid, input, value = 0) {
  const inputs = input.split("");
  const row = GRID_MARKER.indexOf(inputs[0])
  const col = parseInt(inputs[1] ) - 1

  grid[row][col] = value;
}

// ///////////////////////////////////////////////////////
// MAIN CODE AREA BUT DON'T MIX WITH OTHER FUNCTION!
// ///////////////////////////////////////////////////////



const grid = genGridOf(5, 5);

handleInput(grid, "A5", "X")
handleInput(grid, "A4", "0")

showGrid(grid)


