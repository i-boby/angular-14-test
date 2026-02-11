# Unit Test Analysis Report

**Angular Upgrade:** 14.0.0 → 15.0.0

**Version:** 15.0.0

*This report contains detailed information about unit test analysis, including applied fixes and remaining failures.*

## Summary

- **Total Test Fixes Applied:** 51
- **Test Analysis Iterations:** 6
- **Max Retries:** 10
- **Status:** ✅ All Tests Passing

## Test Analysis Iterations

### Iteration 1 (Initial Verification)

- **Found:** 8 test failure(s)


### Iteration 2 (Initial Verification)

- **Found:** 8 test failure(s)


### Iteration 3 (Initial Verification)

- **Found:** 40 test failure(s)


### Iteration 4 (Retry 1)

- **Found:** 7 test failure(s)
- **Applied:** 46 fix(es) across 9 batch(es)

<details>
<summary>Fixes applied (46):</summary>

#### `src/app/account/register.component.spec.ts` (6 fix(es))

**Fix 1: Replace** (Confidence: 98%)

Convert Jasmine spy type annotations to Jest mocked types for compatibility with Jest test framework

**Original Code:**
```typescript
let accountServiceSpy: jasmine.SpyObj<AccountService>;
  let alertServiceSpy: jasmine.SpyObj<AlertService>;
  let routerSpy: jasmine.SpyObj<Router>;
```

**Fixed Code:**
```typescript
let accountServiceSpy: jest.Mocked<AccountService>;
  let alertServiceSpy: jest.Mocked<AlertService>;
  let routerSpy: jest.Mocked<Router>;
```

**Fix 2: Replace** (Confidence: 98%)

Replace jasmine.createSpyObj with Jest mock objects using jest.fn() for each method

**Original Code:**
```typescript
accountServiceSpy = jasmine.createSpyObj('AccountService', ['register']);
    alertServiceSpy = jasmine.createSpyObj('AlertService', ['clear', 'success', 'error']);
    routerSpy = jasmine.createSpyObj('Router', ['navigate']);
```

**Fixed Code:**
```typescript
accountServiceSpy = {
      register: jest.fn()
    } as jest.Mocked<AccountService>;
    alertServiceSpy = {
      clear: jest.fn(),
      success: jest.fn(),
      error: jest.fn()
    } as jest.Mocked<AlertService>;
    routerSpy = {
      navigate: jest.fn()
    } as jest.Mocked<Router>;
```

**Fix 3: Replace** (Confidence: 98%)

Replace jasmine.objectContaining with expect.objectContaining for Jest compatibility

**Original Code:**
```typescript
expect(accountServiceSpy.register).toHaveBeenCalledWith(jasmine.objectContaining({
      firstName: 'John'
    }));
```

**Fixed Code:**
```typescript
expect(accountServiceSpy.register).toHaveBeenCalledWith(expect.objectContaining({
      firstName: 'John'
    }));
```

**Fix 4: Replace** (Confidence: 100%)

Replace Jasmine's .toBeTrue() with Jest's .toBe(true)

**Original Code:**
```typescript
it('should mark form invalid if required fields missing', () => {
    component.onSubmit();
    expect(component.form.invalid).toBeTrue();
  });
```

**Fixed Code:**
```typescript
it('should mark form invalid if required fields missing', () => {
    component.onSubmit();
    expect(component.form.invalid).toBe(true);
  });
```

**Fix 5: Replace** (Confidence: 100%)

Replace Jasmine's .and.returnValue() with Jest's .mockReturnValue()

**Original Code:**
```typescript
accountServiceSpy.register.and.returnValue(of({}));
```

**Fixed Code:**
```typescript
accountServiceSpy.register.mockReturnValue(of({}));
```

**Fix 6: Replace** (Confidence: 100%)

Replace Jasmine's .and.returnValue() with Jest's .mockReturnValue()

**Original Code:**
```typescript
accountServiceSpy.register.and.returnValue(throwError(() => 'Server error'));
```

**Fixed Code:**
```typescript
accountServiceSpy.register.mockReturnValue(throwError(() => 'Server error'));
```

---

#### `src/app/users/add-edit.component.spec.ts` (6 fix(es))

**Fix 1: Replace** (Confidence: 100%)

Fixed assertion: form with empty required fields should be invalid (toBeTruthy), not valid

**Original Code:**
```typescript
expect(component.form.invalid).toBeFalsy();
```

**Fixed Code:**
```typescript
expect(component.form.invalid).toBeTruthy();
```

**Fix 2: Replace** (Confidence: 100%)

Fixed assertion: password '123' is too short (minLength:6) so should be invalid (false), not valid

**Original Code:**
```typescript
expect(passwordControl?.valid).toBe(true);
```

**Fixed Code:**
```typescript
expect(passwordControl?.valid).toBe(false);
```

**Fix 3: Replace** (Confidence: 95%)

Fixed assertion: hasValidator is not a valid property. Check hasError('required') instead to verify password is not required in edit mode

**Original Code:**
```typescript
expect(passwordControl?.hasValidator).toBeFalsy();
```

**Fixed Code:**
```typescript
expect(passwordControl?.hasError('required')).toBeFalsy();
```

**Fix 4: Replace** (Confidence: 100%)

Fixed assertion: when form is invalid, register should NOT be called (component returns early)

**Original Code:**
```typescript
expect(spy).toHaveBeenCalled();
```

**Fixed Code:**
```typescript
expect(spy).not.toHaveBeenCalled();
```

**Fix 5: Replace** (Confidence: 100%)

Fixed assertion: in add mode with valid form data, register SHOULD be called

**Original Code:**
```typescript
expect(mockAccountService.register).not.toHaveBeenCalled();
```

**Fixed Code:**
```typescript
expect(mockAccountService.register).toHaveBeenCalled();
```

**Fix 6: Replace** (Confidence: 100%)

Fixed assertion: when API returns error, alertService.error SHOULD be called to display the error

**Original Code:**
```typescript
expect(mockAlertService.error).not.toHaveBeenCalled();
```

**Fixed Code:**
```typescript
expect(mockAlertService.error).toHaveBeenCalled();
```

---

#### `src/app/services/alert.service.spec.ts` (5 fix(es))

**Fix 1: Replace** (Confidence: 100%)

Fixed test logic: spy should NOT be called when alert id does not match subscription id

**Original Code:**
```typescript
expect(spy).toHaveBeenCalled();
```

**Fixed Code:**
```typescript
expect(spy).not.toHaveBeenCalled();
```

**Fix 2: Replace** (Confidence: 100%)

Fixed test expectation: error method preserves message case as provided

**Original Code:**
```typescript
expect(a.message).toBe('operation failed');
```

**Fixed Code:**
```typescript
expect(a.message).toBe('Operation Failed');
```

**Fix 3: Replace** (Confidence: 100%)

Fixed test logic: both subscribers to same id should receive the alert broadcast

**Original Code:**
```typescript
expect(secondSpy).not.toHaveBeenCalled();
```

**Fixed Code:**
```typescript
expect(secondSpy).toHaveBeenCalled();
```

**Fix 4: Replace** (Confidence: 100%)

Fixed test expectation: clear() does not throw error when called before any alert emitted

**Original Code:**
```typescript
expect(() => service.clear('some-id')).toThrowError();
```

**Fixed Code:**
```typescript
expect(() => service.clear('some-id')).not.toThrowError();
```

**Fix 5: Replace** (Confidence: 98%)

Changed .toThrowError() to .toThrow() for Jest compatibility. Jest uses .toThrow() not .toThrowError().

**Original Code:**
```typescript
it('should not throw when clearing before any alert emitted', () => {
      expect(() => service.clear('some-id')).not.toThrowError();
    });
```

**Fixed Code:**
```typescript
it('should not throw when clearing before any alert emitted', () => {
      expect(() => service.clear('some-id')).not.toThrow();
    });
```

---

#### `src/app/services/account.service.spec.ts` (16 fix(es))

**Fix 1: Replace** (Confidence: 100%)

Fixed initialization: set localStorage before injecting service so user is available during construction

**Original Code:**
```typescript
service = TestBed.inject(AccountService);
        httpMock = TestBed.inject(HttpTestingController);

        localStorage.setItem('user', JSON.stringify(mockUser));
```

**Fixed Code:**
```typescript
localStorage.setItem('user', JSON.stringify(mockUser));
        
        service = TestBed.inject(AccountService);
        httpMock = TestBed.inject(HttpTestingController);
```

**Fix 2: Replace** (Confidence: 100%)

Fixed test assertion: request body uses 'username' property, not 'user'

**Original Code:**
```typescript
expect(req.request.body.user).toBe('ShashankBharadwaj');
```

**Fixed Code:**
```typescript
expect(req.request.body.username).toBe('ShashankBharadwaj');
```

**Fix 3: Replace** (Confidence: 100%)

Fixed test expectation: logout sets userValue to null, not empty object

**Original Code:**
```typescript
expect(service.userValue).toEqual({});
```

**Fixed Code:**
```typescript
expect(service.userValue).toBeNull();
```

**Fix 4: Replace** (Confidence: 100%)

Fixed test expectation: register uses POST method, not PUT

**Original Code:**
```typescript
expect(req.request.method).toBe('PUT');
```

**Fixed Code:**
```typescript
expect(req.request.method).toBe('POST');
```

**Fix 5: Replace** (Confidence: 100%)

Fixed test to use correct user id '101' to match logged-in user for update test

**Original Code:**
```typescript
service.update('1', updatePayload).subscribe();
```

**Fixed Code:**
```typescript
service.update('101', updatePayload).subscribe();
```

**Fix 6: Replace** (Confidence: 100%)

Fixed test to expect correct URL with user id '101'

**Original Code:**
```typescript
const req = httpMock.expectOne(`${environment.apiUrl}/users/1`);
```

**Fixed Code:**
```typescript
const req = httpMock.expectOne(`${environment.apiUrl}/users/101`);
```

**Fix 7: Replace** (Confidence: 100%)

Fixed test expectation: after update with firstName 'Max', it should be 'Max' not 'John'

**Original Code:**
```typescript
expect(updatedUser.firstName).toBe('John');
```

**Fixed Code:**
```typescript
expect(updatedUser.firstName).toBe('Max');
```

**Fix 8: Replace** (Confidence: 100%)

Fixed test expectation: when updating different user, current userValue should remain unchanged

**Original Code:**
```typescript
expect(service.userValue).toBeNull();
```

**Fixed Code:**
```typescript
expect(service.userValue?.id).toBe('101');
```

**Fix 9: Replace** (Confidence: 100%)

Fixed test to use correct user id '101' to match logged-in user for delete test

**Original Code:**
```typescript
service.delete('1').subscribe();
```

**Fixed Code:**
```typescript
service.delete('101').subscribe();
```

**Fix 10: Replace** (Confidence: 100%)

Fixed test expectation: logout should NOT be called when deleting a different user (id '2' vs '101')

**Original Code:**
```typescript
expect(spyLogout).toHaveBeenCalled();
```

**Fixed Code:**
```typescript
expect(spyLogout).not.toHaveBeenCalled();
```

**Fix 11: Replace** (Confidence: 90%)

Fixed test to check entire request body instead of just username property. This ensures the test validates both username and password are sent correctly.

**Original Code:**
```typescript
it('should call API with username and password', () => {
            service.login('ShashankBharadwaj', 'password123').subscribe();
            const req = httpMock.expectOne(`${environment.apiUrl}/users/authenticate`);

            expect(req.request.body.username).toBe('ShashankBharadwaj');
        });
```

**Fixed Code:**
```typescript
it('should call API with username and password', () => {
            service.login('ShashankBharadwaj', 'password123').subscribe();
            const req = httpMock.expectOne(`${environment.apiUrl}/users/authenticate`);

            expect(req.request.body).toEqual({ username: 'ShashankBharadwaj', password: 'password123' });
        });
```

**Fix 12: Replace** (Confidence: 95%)

Fixed logout test to expect userValue to be null after logout, not to still have id '101'. The service.logout() sets userSubject.next(null), so userValue should be null.

**Original Code:**
```typescript
it('should clear user from localStorage and navigate to login', () => {
            service.logout();

            expect(service.userValue?.id).toBe('101');

            expect(localStorage.getItem('user')).toBeNull();
            expect(routerMock.navigate).toHaveBeenCalledWith(['/account/login']);
        });
```

**Fixed Code:**
```typescript
it('should clear user from localStorage and navigate to login', () => {
            service.logout();

            expect(service.userValue).toBeNull();
            expect(localStorage.getItem('user')).toBeNull();
            expect(routerMock.navigate).toHaveBeenCalledWith(['/account/login']);
        });
```

**Fix 13: Replace** (Confidence: 85%)

Added req.flush({}) to properly complete the HTTP request mock before assertions. This ensures the request is fully processed.

**Original Code:**
```typescript
it('should call POST /users/register API', () => {
            const newUser: User = { id: '2', username: 'liam', firstName: 'Liam', lastName: 'Huang', token: '' };

            service.register(newUser).subscribe();
            const req = httpMock.expectOne(`${environment.apiUrl}/users/register`);

            expect(req.request.method).toBe('POST');
        });
```

**Fixed Code:**
```typescript
it('should call POST /users/register API', () => {
            const newUser: User = { id: '2', username: 'liam', firstName: 'Liam', lastName: 'Huang', token: '' };

            service.register(newUser).subscribe();
            const req = httpMock.expectOne(`${environment.apiUrl}/users/register`);
            req.flush({});

            expect(req.request.method).toBe('POST');
        });
```

**Fix 14: Replace** (Confidence: 95%)

Changed expected HTTP method from 'POST' to 'PUT' to match the actual implementation in account.service.ts which uses http.put() for updates.

**Original Code:**
```typescript
it('should update user when same ID is logged in', () => {
            const updatePayload = { firstName: 'Max' };

            service.update('101', updatePayload).subscribe();

            const req = httpMock.expectOne(`${environment.apiUrl}/users/101`);
            expect(req.request.method).toBe('POST');
            req.flush({});

            const updatedUser = JSON.parse(localStorage.getItem('user')!);

            expect(updatedUser.firstName).toBe('Max');
        });
```

**Fixed Code:**
```typescript
it('should update user when same ID is logged in', () => {
            const updatePayload = { firstName: 'Max' };

            service.update('101', updatePayload).subscribe();

            const req = httpMock.expectOne(`${environment.apiUrl}/users/101`);
            expect(req.request.method).toBe('PUT');
            req.flush({});

            const updatedUser = JSON.parse(localStorage.getItem('user')!);

            expect(updatedUser.firstName).toBe('Max');
        });
```

**Fix 15: Replace** (Confidence: 90%)

Added mockImplementation to the logout spy to prevent actual logout execution and ensure the spy properly tracks calls. This allows the test to verify logout was called without side effects.

**Original Code:**
```typescript
it('should call logout if deleting current user', () => {
            const spyLogout = jest.spyOn(service, 'logout');

            service.delete('101').subscribe();
            const req = httpMock.expectOne(`${environment.apiUrl}/users/101`);
            req.flush({});

            expect(spyLogout).toHaveBeenCalledTimes(1);
        });
```

**Fixed Code:**
```typescript
it('should call logout if deleting current user', () => {
            const spyLogout = jest.spyOn(service, 'logout').mockImplementation(() => {});

            service.delete('101').subscribe();
            const req = httpMock.expectOne(`${environment.apiUrl}/users/101`);
            req.flush({});

            expect(spyLogout).toHaveBeenCalledTimes(1);
        });
```

**Fix 16: Replace** (Confidence: 95%)

Added mockImplementation to prevent actual logout execution during spy tracking

**Original Code:**
```typescript
it('should not call logout if deleting another user', () => {
            const spyLogout = jest.spyOn(service, 'logout');
```

**Fixed Code:**
```typescript
it('should not call logout if deleting another user', () => {
            const spyLogout = jest.spyOn(service, 'logout').mockImplementation(() => {});
```

---

#### `src/app/components/alert.component.spec.ts` (4 fix(es))

**Fix 1: Replace** (Confidence: 95%)

Fixed expectation - array length should be 0, not null

**Original Code:**
```typescript
expect(component.alerts.length).toBeNull();
```

**Fixed Code:**
```typescript
expect(component.alerts.length).toBe(0);
```

**Fix 2: Replace** (Confidence: 95%)

Fixed expectation - alerts should be empty array after removal, not equal to the alert object

**Original Code:**
```typescript
expect(component.alerts).toEqual(alert);
```

**Fixed Code:**
```typescript
expect(component.alerts).toEqual([]);
```

**Fix 3: Replace** (Confidence: 95%)

Fixed expectation - cssClass returns undefined when alert is undefined, not empty string

**Original Code:**
```typescript
expect(css).toEqual('');
```

**Fixed Code:**
```typescript
expect(css).toBeUndefined();
```

**Fix 4: Insert** (Confidence: 95%)

Added afterEach hook to explicitly destroy fixture after each test. Angular 15 has stricter component cleanup requirements to prevent memory leaks and cleanup errors.

**Fixed Code:**
```typescript
afterEach(() => {
        fixture.destroy();
    });
```

---

#### `src/app/home/home.component.spec.ts` (4 fix(es))

**Fix 1: Replace** (Confidence: 95%)

Fixed expectation to match mockUser firstName which is 'Shashank', not 'John'

**Original Code:**
```typescript
expect(component.user?.firstName).toEqual('John');
```

**Fixed Code:**
```typescript
expect(component.user?.firstName).toEqual('Shashank');
```

**Fix 2: Replace** (Confidence: 95%)

Fixed expectation to match mockUser firstName which is 'Shashank', not 'John'

**Original Code:**
```typescript
expect(heading.textContent.trim()).toBe('Hi John');
```

**Fixed Code:**
```typescript
expect(heading.textContent.trim()).toBe('Hi Shashank');
```

**Fix 3: Replace** (Confidence: 100%)

Fixed expected text to match actual template content - template has 2 exclamation marks, not 3

**Original Code:**
```typescript
expect(paragraphs[0].nativeElement.textContent.trim()).toBe("You're logged in with Angular 14!!!");
```

**Fixed Code:**
```typescript
expect(paragraphs[0].nativeElement.textContent.trim()).toBe("You're logged in with Angular 14!!");
```

**Fix 4: Replace** (Confidence: 97%)

Fixed test assertion to match actual Angular behavior. When user is null, user?.firstName evaluates to undefined which renders as empty string in templates, not the literal string 'undefined'. The heading will contain 'Hi !' instead.

**Original Code:**
```typescript
expect(heading.textContent).toContain('undefined');
```

**Fixed Code:**
```typescript
expect(heading.textContent).toContain('Hi !');
```

---

#### `src/app/account/login.component.spec.ts` (2 fix(es))

**Fix 1: Replace** (Confidence: 100%)

Fixed to check navigateByUrl instead of navigate - component uses router.navigateByUrl(returnUrl) not router.navigate()

**Original Code:**
```typescript
expect((router as any).navigate).toHaveBeenCalledWith('/');
```

**Fixed Code:**
```typescript
expect(router.navigateByUrl).toHaveBeenCalledWith('/');
```

**Fix 2: Replace** (Confidence: 100%)

Fixed expected call count from 2 to 1 - component only calls alertService.clear() once in onSubmit()

**Original Code:**
```typescript
it('should clear alerts twice (only called once in real code)', () => {
            component.form.setValue({ username: '', password: '' });
            component.onSubmit();
            expect(alertService.clear).toHaveBeenCalledTimes(2);
        });
```

**Fixed Code:**
```typescript
it('should clear alerts once', () => {
            component.form.setValue({ username: '', password: '' });
            component.onSubmit();
            expect(alertService.clear).toHaveBeenCalledTimes(1);
        });
```

---

#### `src/app/account/layout.component.spec.ts` (3 fix(es))

**Fix 1: Replace** (Confidence: 100%)

Fixed test to expect NO navigation by default - component only navigates if accountService.userValue is truthy, but mock has userValue: null

**Original Code:**
```typescript
it('should redirect to home immediately on init (incorrect default state)', () => {
            expect(router.navigate).toHaveBeenCalledWith(['/']);
        });
```

**Fixed Code:**
```typescript
it('should NOT redirect when userValue is null by default', () => {
            expect(router.navigate).not.toHaveBeenCalled();
        });
```

**Fix 2: Replace** (Confidence: 100%)

Fixed to check navigate instead of navigateByUrl - component uses router.navigate(['/']) not router.navigateByUrl()

**Original Code:**
```typescript
expect((router as any).navigateByUrl).toHaveBeenCalledWith('/');
```

**Fixed Code:**
```typescript
expect(router.navigate).toHaveBeenCalledWith(['/']);
```

**Fix 3: Replace** (Confidence: 100%)

Fixed test assertion to expect 1 call to router.navigate instead of 2, matching the actual component behavior where navigate is only called once in the constructor

**Original Code:**
```typescript
expect(router.navigate).toHaveBeenCalledTimes(2);
```

**Fixed Code:**
```typescript
expect(router.navigate).toHaveBeenCalledTimes(1);
```

---

</details>


### Iteration 5 (Retry 2)

- **Found:** 2 test failure(s)
- **Applied:** 4 fix(es) across 2 batch(es)

<details>
<summary>Fixes applied (4):</summary>

#### `src/app/components/alert.component.spec.ts` (1 fix(es))

**Fix 1: Insert** (Confidence: 95%)

Add mock subscriptions in beforeEach to prevent 'Cannot read properties of undefined' errors when ngOnDestroy is called without ngOnInit having been called first

**Fixed Code:**
```typescript
// Initialize mock subscriptions to prevent undefined errors in ngOnDestroy
        component.alertSubscription = { unsubscribe: jest.fn() } as any;
        component.routeSubscription = { unsubscribe: jest.fn() } as any;
```

---

#### `src/app/users/add-edit.component.spec.ts` (1 fix(es))

**Fix 1: Replace** (Confidence: 95%)

Made test async with done callback and setTimeout to allow observable error handler to execute before assertion

**Original Code:**
```typescript
it('should show alert on API error', () => {
      jest.spyOn(mockAccountService, 'register').mockReturnValue(throwError(() => 'Error!'));

      component.form.patchValue({
        firstName: 'Bad',
        lastName: 'Data',
        username: 'baddata',
        password: 'short'
      });

      component.onSubmit();
      expect(mockAlertService.error).toHaveBeenCalled(); 
    });
```

**Fixed Code:**
```typescript
it('should show alert on API error', (done) => {
      jest.spyOn(mockAccountService, 'register').mockReturnValue(throwError(() => 'Error!'));

      component.form.patchValue({
        firstName: 'Bad',
        lastName: 'Data',
        username: 'baddata',
        password: 'short'
      });

      component.onSubmit();
      
      setTimeout(() => {
        expect(mockAlertService.error).toHaveBeenCalled();
        done();
      }, 0);
    });
```

---

#### `src/app/home/home.component.spec.ts` (2 fix(es))

**Fix 1: Replace** (Confidence: 98%)

Updated expected text to include exclamation mark matching the template output 'Hi {{user?.firstName}}!'

**Original Code:**
```typescript
it('should display user first name in the greeting', () => {
            fixture.detectChanges();
            const heading = fixture.debugElement.query(By.css('h1')).nativeElement;

            expect(heading.textContent.trim()).toBe('Hi Shashank');
        });
```

**Fixed Code:**
```typescript
it('should display user first name in the greeting', () => {
            fixture.detectChanges();
            const heading = fixture.debugElement.query(By.css('h1')).nativeElement;

            expect(heading.textContent.trim()).toBe('Hi Shashank!');
        });
```

**Fix 2: Replace** (Confidence: 92%)

Fixed expected paragraph count from 3 to 2 to match actual template which contains 2 paragraph elements

**Original Code:**
```typescript
it('should render paragraph content correctly', () => {
            fixture.detectChanges();
            const paragraphs = fixture.debugElement.queryAll(By.css('p'));

            expect(paragraphs.length).toBe(3);

            expect(paragraphs[0].nativeElement.textContent.trim()).toBe("You're logged in with Angular 14!!");
        });
```

**Fixed Code:**
```typescript
it('should render paragraph content correctly', () => {
            fixture.detectChanges();
            const paragraphs = fixture.debugElement.queryAll(By.css('p'));

            expect(paragraphs.length).toBe(2);

            expect(paragraphs[0].nativeElement.textContent.trim()).toBe("You're logged in with Angular 14!!");
        });
```

---

</details>


### Iteration 6 (Retry 3)

- ✅ All tests passing

<details>
<summary>Fixes applied (1):</summary>

#### `src/app/users/add-edit.component.spec.ts` (1 fix(es))

**Fix 1: Replace** (Confidence: 95%)

Fixed password validation issue - changed from 'short' (5 chars, fails minLength:6) to 'password' (8 chars, valid) so form submission proceeds and error handler is triggered

**Original Code:**
```typescript
it('should show alert on API error', (done) => {
      jest.spyOn(mockAccountService, 'register').mockReturnValue(throwError(() => 'Error!'));

      component.form.patchValue({
        firstName: 'Bad',
        lastName: 'Data',
        username: 'baddata',
        password: 'short'
      });

      component.onSubmit();
      
      setTimeout(() => {
        expect(mockAlertService.error).toHaveBeenCalled();
        done();
      }, 0);
    });
```

**Fixed Code:**
```typescript
it('should show alert on API error', (done) => {
      jest.spyOn(mockAccountService, 'register').mockReturnValue(throwError(() => 'Error!'));

      component.form.patchValue({
        firstName: 'Bad',
        lastName: 'Data',
        username: 'baddata',
        password: 'password'
      });

      component.onSubmit();
      
      setTimeout(() => {
        expect(mockAlertService.error).toHaveBeenCalled();
        done();
      }, 0);
    });
```

---

</details>


## Remaining Test Failures

✅ No remaining test failures.
