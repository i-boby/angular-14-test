import 'jest-preset-angular/setup-jest';
// Provide jasmine global for compatibility with Jasmine-style tests
globalThis.jasmine = {
  createSpyObj: (baseName: string, methodNames: string[]) => {
    const obj: any = {};
    methodNames.forEach(name => {
      obj[name] = jest.fn();
    });
    return obj;
  }
};

// Provide jasmine global for compatibility with Jasmine-style tests
globalThis.jasmine = {
  createSpyObj: (baseName: string, methodNames: string[]) => {
    const obj: any = {};
    methodNames.forEach(name => {
      obj[name] = jest.fn();
    });
    return obj;
  }
};


// Provide jasmine global for compatibility with Jasmine-style tests
globalThis.jasmine = {
  createSpyObj: (baseName: string, methodNames: string[]) => {
    const obj: any = {};
    methodNames.forEach(name => {
      obj[name] = jest.fn();
    });
    return obj;
  }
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
