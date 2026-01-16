import 'jest-preset-angular/setup-jest';

// Mock jasmine global for zone.js compatibility with Jest
global.jasmine = {
  getEnv: () => ({
    addReporter: () => {},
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
