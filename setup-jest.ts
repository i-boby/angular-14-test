import 'zone.js';
import 'zone.js/testing';

import 'jest-preset-angular/setup-jest';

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


// Provide Jasmine globals for Jest compatibility
global.jasmine = {
  createSpy: jest.fn,
  createSpyObj: (baseName: string, methodNames: string[]) => {
    const obj: any = {};
    methodNames.forEach(methodName => {
      obj[methodName] = jest.fn();
    });
    return obj;
  },
  any: (constructor: any) => expect.any(constructor),
  anything: () => expect.anything(),
  objectContaining: (sample: any) => expect.objectContaining(sample),
  arrayContaining: (sample: any[]) => expect.arrayContaining(sample),
  stringMatching: (expected: string | RegExp) => expect.stringMatching(expected),
} as any;
