import 'jest-preset-angular/setup-jest';

// Add jasmine global for compatibility with jasmine-style tests
global.jasmine = {
  createSpyObj: (baseName: string, methodNames: string[]) => {
    const obj: any = {};
    methodNames.forEach(methodName => {
      obj[methodName] = jest.fn();
    });
    return obj;
  },
  any: (expectedClass: any) => expect.any(expectedClass),
  objectContaining: (sample: any) => expect.objectContaining(sample),
  arrayContaining: (sample: any[]) => expect.arrayContaining(sample),
  stringMatching: (expected: string | RegExp) => expect.stringMatching(expected),
};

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
