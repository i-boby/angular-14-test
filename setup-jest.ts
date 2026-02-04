



// Provide Jasmine-compatible global for tests that use jasmine.createSpyObj
global.jasmine = {
  createSpyObj: (baseName: string, methodNames: string[]) => {
    const obj: any = {};
    methodNames.forEach((methodName) => {
      obj[methodName] = jest.fn();
    });
    return obj;
  },
} as any;

// Optional: silence Angular test env warnings
if (typeof window !== 'undefined') {
  Object.defineProperty(window, 'CSS', { value: null });
}
if (typeof document !== 'undefined') {
  Object.defineProperty(document, 'doctype', {
    value: '<!DOCTYPE html>',
  });
  if (document.body && document.body.style) {
    Object.defineProperty(document.body.style, 'transform', {
      value: () => ({
        enumerable: true,
        configurable: true,
      }),
    });
  }
}
