import 'jest-preset-angular/setup-jest';

// Add Jasmine globals for compatibility with Jasmine-style tests
global.jasmine = {
  createSpyObj: (baseName: string, methodNames: string[]) => {
    const obj: any = {};
    methodNames.forEach(name => {
      obj[name] = jest.fn();
    });
    return obj;
  },
  createSpy: (name?: string) => jest.fn(),
  any: (constructor: any) => expect.any(constructor),
  anything: () => expect.anything(),
  objectContaining: (sample: any) => expect.objectContaining(sample),
  arrayContaining: (sample: any[]) => expect.arrayContaining(sample),
  stringMatching: (expected: string | RegExp) => expect.stringMatching(expected),
} as any;

// Optional: silence Angular test env warnings
Object.defineProperty(window, 'CSS', { value: null });
Object.defineProperty(document, 'doctype', {
  value: '<!DOCTYPE html>',
});
Object.defineProperty(document.body.style, 'transform', {
  value: () => ({
    enumerable: true,
    configurable: true,
  }),
});
