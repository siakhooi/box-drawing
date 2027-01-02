import {Console} from '../main/Console';
import {
  BoxDrawingBuilder,
  BoxStyles,
  HorizontalAlignmentEnum,
  drawBoxToString,
  drawSudokuBoardDouble,
  drawSudokuBoardDoubleToString,
  drawSudokuBoardThick,
  drawSudokuBoardThickToString,
} from '../main/index';
import {ALL_STYLES, SIMPLE_TEST_DATA, TestStyleUnit} from './TestData';
import {TEST_DATA_SIMPLE} from './Sudoku/TestData';

describe('draw to string', () => {
  test.each(ALL_STYLES)(
    'BoxDrawingBuilder.drawBoxToString matches drawBox for $title',
    (testStyle: TestStyleUnit) => {
      for (const text of SIMPLE_TEST_DATA) {
        const lines: string[] = [];
        Console.println = jest.fn().mockImplementation(s => lines.push(s));

        new BoxDrawingBuilder()
          .setData(text)
          .setStyle(testStyle.style)
          .drawBox();

        const printlnMock = jest.fn();
        Console.println = printlnMock;
        const result = new BoxDrawingBuilder()
          .setData(text)
          .setStyle(testStyle.style)
          .drawBoxToString();

        expect(result).toBe(lines.join('\n'));
        expect(printlnMock).not.toHaveBeenCalled();
      }
    },
  );

  test('drawBoxToString helper supports strings and 2D arrays with options', () => {
    const data = [
      ['Name', 'Age'],
      ['Alice', '30'],
      ['Bob', '7'],
    ];

    const lines: string[] = [];
    Console.println = jest.fn().mockImplementation(s => lines.push(s));
    new BoxDrawingBuilder()
      .setData(data)
      .setStyle(BoxStyles.DOUBLE)
      .setDefaultPad(1, 1)
      .align(1, HorizontalAlignmentEnum.RIGHT)
      .drawBox();

    const printlnMock = jest.fn();
    Console.println = printlnMock;
    const result = new BoxDrawingBuilder()
      .setData(data)
      .setStyle(BoxStyles.DOUBLE)
      .setDefaultPad(1, 1)
      .align(1, HorizontalAlignmentEnum.RIGHT)
      .drawBoxToString();

    expect(result).toBe(lines.join('\n'));
    expect(printlnMock).not.toHaveBeenCalled();
    expect(drawBoxToString(BoxStyles.THIN, 'Hi')).toBe('┌──┐\n│Hi│\n└──┘');
  });

  test('drawSudokuBoard*ToString matches drawSudokuBoard* without printing', () => {
    const cases: [(data: string[][]) => void, (data: string[][]) => string][] =
      [
        [drawSudokuBoardThick, drawSudokuBoardThickToString],
        [drawSudokuBoardDouble, drawSudokuBoardDoubleToString],
      ];

    for (const [drawFn, toStringFn] of cases) {
      const lines: string[] = [];
      Console.println = jest.fn().mockImplementation(s => lines.push(s));
      drawFn(TEST_DATA_SIMPLE);

      const printlnMock = jest.fn();
      Console.println = printlnMock;
      const result = toStringFn(TEST_DATA_SIMPLE);

      expect(result).toBe(lines.join('\n'));
      expect(printlnMock).not.toHaveBeenCalled();
    }
  });
});
