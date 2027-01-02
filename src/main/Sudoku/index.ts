import util from 'node:util';
import {Console} from '../Console';
import {BoardLine, BoardStyle} from './BoardStyle';
import {isNoData} from '../ArrayUtil';

const ROW_PRINT_FORMAT = '%s'.repeat(19);

function formatValueLine(line: BoardLine, values: string[]): string {
  return util.format(
    ROW_PRINT_FORMAT,
    line.thickLeft,
    values[0],
    line.thinMiddle,
    values[1],
    line.thinMiddle,
    values[2],
    line.thickMiddle,
    values[3],
    line.thinMiddle,
    values[4],
    line.thinMiddle,
    values[5],
    line.thickMiddle,
    values[6],
    line.thinMiddle,
    values[7],
    line.thinMiddle,
    values[8],
    line.thickRight,
  );
}
function formatLine(line: BoardLine): string {
  return util.format(
    ROW_PRINT_FORMAT,
    line.thickLeft,
    line.value,
    line.thinMiddle,
    line.value,
    line.thinMiddle,
    line.value,
    line.thickMiddle,
    line.value,
    line.thinMiddle,
    line.value,
    line.thinMiddle,
    line.value,
    line.thickMiddle,
    line.value,
    line.thinMiddle,
    line.value,
    line.thinMiddle,
    line.value,
    line.thickRight,
  );
}

function calcCell(values: string[][], row: number, col: number): string {
  return isNoData(values, row, col)
    ? '   '
    : ' ' + values[row][col].substring(0, 1) + ' ';
}
function updateData(values: string[][]): string[][] {
  const data: string[][] = [];

  for (let i = 0; i < 9; i++) {
    data[i] = [];
    for (let j = 0; j < 9; j++) {
      data[i][j] = calcCell(values, i, j);
    }
  }
  return data;
}
function buildBoardLines(values: string[][], boardStyle: BoardStyle): string[] {
  const data = updateData(values);

  return [
    formatLine(boardStyle.Top),
    formatValueLine(boardStyle.Value, data[0]),
    formatLine(boardStyle.Thin),
    formatValueLine(boardStyle.Value, data[1]),
    formatLine(boardStyle.Thin),
    formatValueLine(boardStyle.Value, data[2]),
    formatLine(boardStyle.Thick),
    formatValueLine(boardStyle.Value, data[3]),
    formatLine(boardStyle.Thin),
    formatValueLine(boardStyle.Value, data[4]),
    formatLine(boardStyle.Thin),
    formatValueLine(boardStyle.Value, data[5]),
    formatLine(boardStyle.Thick),
    formatValueLine(boardStyle.Value, data[6]),
    formatLine(boardStyle.Thin),
    formatValueLine(boardStyle.Value, data[7]),
    formatLine(boardStyle.Thin),
    formatValueLine(boardStyle.Value, data[8]),
    formatLine(boardStyle.Bottom),
  ];
}
export function drawBoardToString(
  values: string[][],
  boardStyle: BoardStyle,
): string {
  return buildBoardLines(values, boardStyle).join('\n');
}
export function drawBoard(values: string[][], boardStyle: BoardStyle) {
  for (const line of buildBoardLines(values, boardStyle)) {
    Console.println(line);
  }
}
