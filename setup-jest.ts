import 'jest-preset-angular/setup-jest';

// Add Jasmine compatibility for existing tests
global.jasmine = {
  createSpy: jest.fn,
  createSpyObj: (baseName: string, methodNames: string[]) => {
    const obj: any = {};
    methodNames.forEach(name => {
      obj[name] = jest.fn();
    });
    return obj;
  },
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
