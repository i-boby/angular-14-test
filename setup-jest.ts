import 'zone.js';
import 'zone.js/testing';
import 'jest-preset-angular/setup-jest';

// Provide Jasmine compatibility for tests using Jasmine syntax
globalThis.jasmine = {
  createSpyObj: (baseName: string, methodNames: string[]) => {
    const obj: any = {};
    for (const method of methodNames) {
      obj[method] = jest.fn();
    }
    return obj;
  },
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
