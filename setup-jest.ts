import 'jest-preset-angular/setup-jest';

// Add Jasmine compatibility for tests written with Jasmine syntax
global.jasmine = {
  createSpyObj: (baseName: string, methodNames: string[]) => {
    const obj: any = {};
    methodNames.forEach((methodName) => {
      obj[methodName] = jest.fn();
    });
    return obj;
  },
  objectContaining: (sample: any) => expect.objectContaining(sample),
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
