# Build Error Analysis Report

**Angular Upgrade:** 17.0.0 → 18.0.0

**Version:** 18.0.0

*This report contains detailed information about build errors for each iteration.*

## Summary

- **Total Build Errors:** 15
- **Total Fixes Applied:** 10
- **Build Error Iterations:** 15

## Build Error Iterations

### Iteration 1 - Packages

- **Found:** 1 build error(s)

#### Build Errors

**Error 1: `unknown`**
- **Type:** angular_build_error
- **Message:** found: It appears that "@angular/core" is missing as a dependency. Please ensure it is included in your project.
- **Fixes Applied:** 3

  **Fix Details:**

**Fix 1: Remove** (Confidence: 22%)
  - **File:** `angular.json`
  - **Fix Type:** remove
  - **Description:** [Pattern-matched] Remove defaultProject configuration from angular.json as it's deprecated and can cause build issues in newer Angular versions

  - **Original Code:**
```typescript
"defaultProject":
```


**Fix 2: Replace** (Confidence: 19%)
  - **File:** `tsconfig.json`
  - **Fix Type:** replace
  - **Description:** [Pattern-matched] Ensure proper module resolution is configured in TypeScript config

  - **Original Code:**
```typescript
"compilerOptions": {
```


  - **Fixed Code:**
```typescript
"compilerOptions": {
    "moduleResolution": "node",
```

**Fix 3: Prepend** (Confidence: 19%)
  - **File:** `src/main.ts`
  - **Fix Type:** prepend
  - **Description:** [Pattern-matched] Add zone.js import to main.ts if missing, which is required for Angular to function


  - **Fixed Code:**
```typescript
import 'zone.js/dist/zone';
```



### Iteration 2 (Retry 1) - Packages

- **Found:** 1 build error(s)

#### Build Errors

**Error 1: `unknown`**
- **Type:** angular_build_error
- **Message:** found: It appears that "@angular/core" is missing as a dependency. Please ensure it is included in your project.
- **Fixes Applied:** 3

  **Fix Details:**

**Fix 1: Remove** (Confidence: 22%)
  - **File:** `angular.json`
  - **Fix Type:** remove
  - **Description:** [Pattern-matched] Remove defaultProject configuration from angular.json as it's deprecated and can cause build issues in newer Angular versions

  - **Original Code:**
```typescript
"defaultProject":
```


**Fix 2: Replace** (Confidence: 19%)
  - **File:** `tsconfig.json`
  - **Fix Type:** replace
  - **Description:** [Pattern-matched] Ensure proper module resolution is configured in TypeScript config

  - **Original Code:**
```typescript
"compilerOptions": {
```


  - **Fixed Code:**
```typescript
"compilerOptions": {
    "moduleResolution": "node",
```

**Fix 3: Prepend** (Confidence: 19%)
  - **File:** `src/main.ts`
  - **Fix Type:** prepend
  - **Description:** [Pattern-matched] Add zone.js import to main.ts if missing, which is required for Angular to function


  - **Fixed Code:**
```typescript
import 'zone.js/dist/zone';
```



### Iteration 3 (Retry 2) - Packages

- **Found:** 1 build error(s)

#### Build Errors

**Error 1: `unknown`**
- **Type:** angular_build_error
- **Message:** found: It appears that "@angular/core" is missing as a dependency. Please ensure it is included in your project.
- **Fixes Applied:** 2

  **Fix Details:**

**Fix 1: Remove** (Confidence: 22%)
  - **File:** `angular.json`
  - **Fix Type:** remove
  - **Description:** [Pattern-matched] Remove defaultProject configuration from angular.json as it's deprecated and can cause build issues in newer Angular versions

  - **Original Code:**
```typescript
"defaultProject":
```


**Fix 2: Replace** (Confidence: 19%)
  - **File:** `tsconfig.json`
  - **Fix Type:** replace
  - **Description:** [Pattern-matched] Ensure proper module resolution is configured in TypeScript config

  - **Original Code:**
```typescript
"compilerOptions": {
```


  - **Fixed Code:**
```typescript
"compilerOptions": {
    "moduleResolution": "node",
```



### Iteration 4 (Retry 3) - Packages

- **Found:** 1 build error(s)

#### Build Errors

**Error 1: `unknown`**
- **Type:** angular_build_error
- **Message:** found: It appears that "@angular/core" is missing as a dependency. Please ensure it is included in your project.
- **Fixes Applied:** 2

  **Fix Details:**

**Fix 1: Remove** (Confidence: 22%)
  - **File:** `angular.json`
  - **Fix Type:** remove
  - **Description:** [Pattern-matched] Remove defaultProject configuration from angular.json as it's deprecated and can cause build issues in newer Angular versions

  - **Original Code:**
```typescript
"defaultProject":
```


**Fix 2: Replace** (Confidence: 19%)
  - **File:** `tsconfig.json`
  - **Fix Type:** replace
  - **Description:** [Pattern-matched] Ensure proper module resolution is configured in TypeScript config

  - **Original Code:**
```typescript
"compilerOptions": {
```


  - **Fixed Code:**
```typescript
"compilerOptions": {
    "moduleResolution": "node",
```



### Iteration 5 (Retry 4) - Command

- **Found:** 1 build error(s)

#### Build Errors

**Error 1: `unknown`**
- **Type:** angular_build_error
- **Message:** found: It appears that "@angular/core" is missing as a dependency. Please ensure it is included in your project.
- **Fixes Applied:** None



### Iteration 6 (Retry 5) - Command

- **Found:** 1 build error(s)

#### Build Errors

**Error 1: `unknown`**
- **Type:** angular_build_error
- **Message:** found: It appears that "@angular/core" is missing as a dependency. Please ensure it is included in your project.
- **Fixes Applied:** None



### Iteration 7 (Retry 6) - Command

- **Found:** 1 build error(s)

#### Build Errors

**Error 1: `unknown`**
- **Type:** angular_build_error
- **Message:** found: It appears that "@angular/core" is missing as a dependency. Please ensure it is included in your project.
- **Fixes Applied:** None



### Iteration 8 (Retry 7) - Command

- **Found:** 1 build error(s)

#### Build Errors

**Error 1: `unknown`**
- **Type:** angular_build_error
- **Message:** found: It appears that "@angular/core" is missing as a dependency. Please ensure it is included in your project.
- **Fixes Applied:** None



### Iteration 9 (Retry 8) - Command

- **Found:** 1 build error(s)

#### Build Errors

**Error 1: `unknown`**
- **Type:** angular_build_error
- **Message:** found: It appears that "@angular/core" is missing as a dependency. Please ensure it is included in your project.
- **Fixes Applied:** None



### Iteration 10 (Retry 9) - Command

- **Found:** 1 build error(s)

#### Build Errors

**Error 1: `unknown`**
- **Type:** angular_build_error
- **Message:** found: It appears that "@angular/core" is missing as a dependency. Please ensure it is included in your project.
- **Fixes Applied:** None



### Iteration 11 (Retry 10) - Command

- **Found:** 1 build error(s)

#### Build Errors

**Error 1: `unknown`**
- **Type:** angular_build_error
- **Message:** found: It appears that "@angular/core" is missing as a dependency. Please ensure it is included in your project.
- **Fixes Applied:** None



### Iteration 12 (Retry 11) - Command

- **Found:** 1 build error(s)

#### Build Errors

**Error 1: `unknown`**
- **Type:** angular_build_error
- **Message:** found: It appears that "@angular/core" is missing as a dependency. Please ensure it is included in your project.
- **Fixes Applied:** None



### Iteration 13 (Retry 12) - Command

- **Found:** 1 build error(s)

#### Build Errors

**Error 1: `unknown`**
- **Type:** angular_build_error
- **Message:** found: It appears that "@angular/core" is missing as a dependency. Please ensure it is included in your project.
- **Fixes Applied:** None



### Iteration 14 (Retry 13) - Command

- **Found:** 1 build error(s)

#### Build Errors

**Error 1: `unknown`**
- **Type:** angular_build_error
- **Message:** found: It appears that "@angular/core" is missing as a dependency. Please ensure it is included in your project.
- **Fixes Applied:** None



### Iteration 15 (Retry 14) - Final Build Check

- **Found:** 1 build error(s)

#### Build Errors

**Error 1: `unknown`**
- **Type:** angular_build_error
- **Message:** found: It appears that "@angular/core" is missing as a dependency. Please ensure it is included in your project.
- **Fixes Applied:** None


