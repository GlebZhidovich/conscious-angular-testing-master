import { isNumber, toBooleanProperty, toNumberProperty } from './type-coercion';

describe('isNumber Function', () => {
  it(`should treat integer 100 as a number`, () => {
    expect(isNumber(100)).toBe(true);
  });

  it(`should treat string '100' as a number`, () => {
    expect(isNumber('100')).toBe(true);
  });

  it(`should treat string '' as a NOT number`, () => {
    expect(isNumber('')).toBe(false);
  });

  it(`should treat string '100abc' as a NOT number`, () => {
    expect(isNumber('100abc')).toBe(false);
  });

  it(`should treat object {} as a NOT number`, () => {
    expect(isNumber({})).toBe(false);
  });
});

describe('toBooleanProperty Function', () => {
  it(`should transform string 'false' to boolean false`, () => {
    expect(toBooleanProperty('false')).toBe(false);
  });

  it(`should transform string '' to boolean true`, () => {
    expect(toBooleanProperty('')).toBe(true);
  });

  it(`should transform null to boolean false`, () => {
    expect(toBooleanProperty(null)).toBe(false);
  });
});

describe('toNumberProperty Function', () => {
  it(`should transform number 100 to number 100`, () => {
    expect(toNumberProperty(100)).toBe(100);
  });

  it(`should transform string '100' to number 100`, () => {
    expect(toNumberProperty('100')).toBe(100);
  });

  it(`should transform string '' to number 0`, () => {
    expect(toNumberProperty('')).toBe(0);
  });

  it(`should transform NaN to number 0`, () => {
    expect(toNumberProperty(NaN)).toBe(0);
  });
});
