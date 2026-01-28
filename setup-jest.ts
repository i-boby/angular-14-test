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


// Add Jasmine compatibility for Jest
global.jasmine = {
  createSpyObj: (baseName: string, methodNames: string[]): any => {
    const obj: any = {};
    for (const methodName of methodNames) {
      obj[methodName] = jest.fn();
    }
    return obj;
  },
  objectContaining: (obj: any): any => {
    return expect.objectContaining(obj);
  },
};