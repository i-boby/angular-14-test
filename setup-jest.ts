import 'jest-preset-angular/setup-jest';

// Define jasmine global to prevent "jasmine is not defined" errors
// Some Angular testing utilities may reference jasmine even when using Jest
(global as any).jasmine = {
  getEnv: () => ({
    addReporter: jest.fn(),
  }),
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
