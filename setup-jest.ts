import 'jest-preset-angular/setup-jest';
import { toHaveBeenCalledWith } from '@jest/globals';

// Jasmine compatibility layer for Jest
globalThis.jasmine = {
  createSpyObj: (baseName: string, methodNames: string[]): any => {
    const obj: any = {};
    methodNames.forEach(methodName => {
      obj[methodName] = jest.fn();
    });
    return obj;
  },
  createSpy: (name?: string) => jest.fn(),
  any: (expectedClass: any) => expect.any(expectedClass),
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
