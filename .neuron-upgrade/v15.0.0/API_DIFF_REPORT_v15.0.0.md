## Changes in @angular-devkit/build-angular
Link: [API Diff Report](#api-changes-of-package-angular-devkit-build-angular)

## Changes in @angular/animations
Link: [API Diff Report](#api-changes-of-package-angular-animations)

## Changes in @angular/cli
Link: [API Diff Report](#api-changes-of-package-angular-cli)

## Changes in @angular/common
Link: [API Diff Report](#api-changes-of-package-angular-common)

## Changes in @angular/compiler
Link: [API Diff Report](#api-changes-of-package-angular-compiler)

## Changes in @angular/compiler-cli
Link: [API Diff Report](#api-changes-of-package-angular-compiler-cli)

## Changes in @angular/core
Link: [API Diff Report](#api-changes-of-package-angular-core)

## Changes in @angular/forms
Link: [API Diff Report](#api-changes-of-package-angular-forms)

## Changes in @angular/platform-browser
Link: [API Diff Report](#api-changes-of-package-angular-platform-browser)

## Changes in @angular/platform-browser-dynamic
Link: [API Diff Report](#api-changes-of-package-angular-platform-browser-dynamic)

## Changes in @angular/router
Link: [API Diff Report](#api-changes-of-package-angular-router)

# API Diff Report

## Summary of API Diffs

- **Total API diffs:** 11

# API Changes of Package: @angular-devkit/build-angular
## Version: 14.0.0 → 15.2.11

### Summary Statistics
- Total exports (old): 163
- Total exports (new): 221
- Added: 69
- Removed: 11
- Modified: 27
- Unchanged: 125

### ✅ Added Exports
- `AngularBabelLoaderOptions`
- `AngularCompilerHost`
- `AngularCompilerOptions`
- `AngularHostOptions`
- `BrowserWebpackConfigOptions`
- `BuildEventStats`
- `BuildWatcher`
- `BuilderWatcherCallback`
- `BundleStatsData`
- `CompilerPluginOptions`
- `CrossOriginValue`
- `DiagnosticReporter`
- `DirectoryEntry`
- `EmitFileResult`
- `EntryPointsType`
- `Entrypoint`
- `ExecutionTransformer`
- `FileEmitter`
- `FileImporterWithRequestContextOptions`
- `FindTestsPluginOptions`
- `FontsUnion`
- `IndexHtmlTransform`
- `IndexUnion`
- `JavaScriptTransformerOptions`
- `LessPluginOptions`
- `LoadOutputFileFunctionType`
- `Localize`
- `NormalizedBrowserBuilderSchema`
- `NormalizedBrowserOptions`
- `NormalizedEntryPoint`
- `NormalizedOptimizationOptions`
- `OccurrencesPluginOptions`
- `Polyfills`
- `SassPluginOptions`
- `ScriptElement`
- `ServiceWorkerPluginOptions`
- `StyleElement`
- `StylesUnion`
- `StylesWebpackPluginOptions`
- `TranslationLoader`
- `WebpackPartialGenerator`
- `WebpackStatsOptions`
- `assertIsError`
- `augmentAppWithServiceWorkerCore`
- `augmentAppWithServiceWorkerEsbuild`
- `buildEsbuildBrowser`
- `bundleComponentStylesheet`
- `checkCommonJSModules`
- `createAngularCompilerHost`
- `createCssResourcePlugin`
- ... and 19 more

### ❌ Removed Exports (Breaking Changes)
- `SingleTestTransformLoaderOptions`
- `bundle`
- `bundleStylesheetFile`
- `bundleStylesheetText`
- `countOccurrences`
- `createI18nPlugins`
- `findTests`
- `generateBundleStats`
- `getAnalyticsConfig`
- `getMainFieldsAndConditionNames`
- `resolveGlobalStyles`

### ⚠️ Modified Exports (Potential Breaking Changes)

#### `WebpackConfigOptions`
  - Added members: projectName
  - Removed members: scriptTarget
  - **Old**: `interface WebpackConfigOptions { root: string; logger: logging.Logger; projectRoot: string; sourceRoot?: string; buildOptions: T; tsConfig: ParsedConfiguration; tsConfigPath: string; scriptTarget: import('typescript').ScriptTarget; p... }`
  - **New**: `interface WebpackConfigOptions { root: string; logger: logging.Logger; projectRoot: string; sourceRoot?: string; buildOptions: T; tsConfig: ParsedConfiguration; tsConfigPath: string; projectName: string; }`

#### `globalScriptsByBundleName`
  - Parameters changed: root: string, scripts: ScriptElement[] -> scripts: ScriptElement[]
  - **Old**: `function globalScriptsByBundleName(root: string, scripts: ScriptElement[]): `
  - **New**: `function globalScriptsByBundleName(scripts: ScriptElement[]): `

#### `I18nPluginCreators`
  - Removed members: makeEs5TranslatePlugin
  - **Old**: `interface I18nPluginCreators { makeEs2015TranslatePlugin: typeof makeEs2015TranslatePlugin; makeEs5TranslatePlugin: typeof makeEs5TranslatePlugin; makeLocalePlugin: typeof makeLocalePlugin; }`
  - **New**: `interface I18nPluginCreators { makeEs2015TranslatePlugin: typeof makeEs2015TranslatePlugin; makeLocalePlugin: typeof makeLocalePlugin; }`

#### `normalizeBrowserSchema`
  - Parameters changed: workspaceRoot: string, projectRoot: string, projectSourceRoot: string | undefined, options: BrowserBuilderSchema, metadata: json.JsonObject -> workspaceRoot: string, projectRoot: string, projectSourceRoot: string | undefined, options: BrowserBuilderSchema, metadata: json.JsonObject, logger: logging.LoggerApi
  - **Old**: `function normalizeBrowserSchema(workspaceRoot: string, projectRoot: string, projectSourceRoot: string | undefined, options: BrowserBuilderSchema, metadata: json.JsonObject): NormalizedBrowserBuilderSchema`
  - **New**: `function normalizeBrowserSchema(workspaceRoot: string, projectRoot: string, projectSourceRoot: string | undefined, options: BrowserBuilderSchema, metadata: json.JsonObject, logger: logging.LoggerApi): NormalizedBrowserBuilderSchema`

#### `createCompilerPlugin`
  - Parameters changed: pluginOptions: {
    sourcemap: boolean;
    tsconfig: string;
    advancedOptimizations?: boolean;
}, styleOptions: BundleStylesheetOptions -> pluginOptions: CompilerPluginOptions, styleOptions: BundleStylesheetOptions & {
    inlineStyleLanguage: string;
}
  - **Old**: `function createCompilerPlugin(pluginOptions: {
    sourcemap: boolean;
    tsconfig: string;
    advancedOptimizations?: boolean;
}, styleOptions: BundleStylesheetOptions): Plugin`
  - **New**: `function createCompilerPlugin(pluginOptions: CompilerPluginOptions, styleOptions: BundleStylesheetOptions & {
    inlineStyleLanguage: string;
}): Plugin`

#### `ExtractI18nBuilderOptions`
  - Type changed from 'export' to 'type'
  - Signature modified
  - **Old**: `export {ExtractI18nBuilderOptions}`
  - **New**: `type ExtractI18nBuilderOptions = Schema`

#### `logMessages`
  - Parameters changed: context: BuilderContext, { errors, warnings }: {
    errors: Message[];
    warnings: Message[];
} -> context: BuilderContext, { errors, warnings }: {
    errors?: PartialMessage[];
    warnings?: PartialMessage[];
}
  - **Old**: `function logMessages(context: BuilderContext, { errors, warnings }: {
    errors: Message[];
    warnings: Message[];
}): Promise<void>`
  - **New**: `function logMessages(context: BuilderContext, { errors, warnings }: {
    errors?: PartialMessage[];
    warnings?: PartialMessage[];
}): Promise<void>`

#### `augmentAppWithServiceWorker`
  - Parameters changed: appRoot: string, workspaceRoot: string, outputPath: string, baseHref: string, ngswConfigPath?: string -> appRoot: string, workspaceRoot: string, outputPath: string, baseHref: string, ngswConfigPath?: string, inputputFileSystem?: typeof fsPromises, outputFileSystem?: typeof fsPromises
  - **Old**: `function augmentAppWithServiceWorker(appRoot: string, workspaceRoot: string, outputPath: string, baseHref: string, ngswConfigPath?: string): Promise<void>`
  - **New**: `function augmentAppWithServiceWorker(appRoot: string, workspaceRoot: string, outputPath: string, baseHref: string, ngswConfigPath?: string, inputputFileSystem?: typeof fsPromises, outputFileSystem?: typeof fsPromises): Promise<void>`

#### `BrowserBuilderOutput`
  - Type changed from 'export' to 'type'
  - Signature modified
  - **Old**: `export {BrowserBuilderOutput}`
  - **New**: `type BrowserBuilderOutput = BuilderOutput & { stats: BuildEventStats`

#### `DevServerBuilderOutput`
  - Type changed from 'export' to 'type'
  - Signature modified
  - **Old**: `export {DevServerBuilderOutput}`
  - **New**: `type DevServerBuilderOutput = DevServerBuildOutput & { baseUrl: string`

#### `AssetPatternClass`
  - Added members: followSymlinks
  - Removed members: ignore, input
  - **Old**: `interface AssetPatternClass { /** * The pattern to match. */ glob: string; /** * An array of globs to ignore. */ ignore?: string[]; /** * The input directory path in which to apply 'glob'. Defaults to the project root. */ input: s... }`
  - **New**: `interface AssetPatternClass { /** * Allow glob patterns to follow symlink directories. This allows subdirectories of the * symlink to be searched. */ followSymlinks?: boolean; /** * The pattern to match. */ glob: string; /** * An ... }`

#### `execute`
  - Parameters changed: options: BrowserBuilderOptions, context: BuilderContext -> options: NgPackagrBuilderOptions, context: BuilderContext
  - Return type changed: Promise<BuilderOutput> -> Observable<BuilderOutput>
  - **Old**: `function execute(options: BrowserBuilderOptions, context: BuilderContext): Promise<BuilderOutput>`
  - **New**: `function execute(options: NgPackagrBuilderOptions, context: BuilderContext): Observable<BuilderOutput>`

#### `AssetPattern`
  - Type changed from 'export' to 'type'
  - Signature modified
  - **Old**: `export {AssetPattern}`
  - **New**: `type AssetPattern = AssetPatternClass | string`

#### `KarmaConfigOptions`
  - Type changed from 'export' to 'type'
  - Signature modified
  - **Old**: `export {KarmaConfigOptions}`
  - **New**: `type KarmaConfigOptions = ConfigOptions & { buildWebpack?: unknown`

#### `SourceMapUnion`
  - Type changed from 'export' to 'type'
  - Signature modified
  - **Old**: `export {SourceMapUnion}`
  - **New**: `type SourceMapUnion = boolean | SourceMapClass`

#### `i18nInlineEmittedFiles`
  - Parameters changed: context: BuilderContext, emittedFiles: EmittedFiles[], i18n: I18nOptions, baseOutputPath: string, outputPaths: string[], scriptsEntryPointName: string[], emittedPath: string, es5: boolean, missingTranslation: 'error' | 'warning' | 'ignore' | undefined -> context: BuilderContext, emittedFiles: EmittedFiles[], i18n: I18nOptions, baseOutputPath: string, outputPaths: string[], scriptsEntryPointName: string[], emittedPath: string, missingTranslation: 'error' | 'warning' | 'ignore' | undefined
  - **Old**: `function i18nInlineEmittedFiles(context: BuilderContext, emittedFiles: EmittedFiles[], i18n: I18nOptions, baseOutputPath: string, outputPaths: string[], scriptsEntryPointName: string[], emittedPath: string, es5: boolean, missingTranslation: 'error' | 'warning' | 'ignore' | undefined): Promise<boolean>`
  - **New**: `function i18nInlineEmittedFiles(context: BuilderContext, emittedFiles: EmittedFiles[], i18n: I18nOptions, baseOutputPath: string, outputPaths: string[], scriptsEntryPointName: string[], emittedPath: string, missingTranslation: 'error' | 'warning' | 'ignore' | undefined): Promise<boolean>`

#### `getInstrumentationExcludedPaths`
  - Parameters changed: sourceRoot: string, excludedPaths: string[] -> root: string, excludedPaths: string[]
  - **Old**: `function getInstrumentationExcludedPaths(sourceRoot: string, excludedPaths: string[]): Set<string>`
  - **New**: `function getInstrumentationExcludedPaths(root: string, excludedPaths: string[]): Set<string>`

#### `OptimizationUnion`
  - Type changed from 'export' to 'type'
  - Signature modified
  - **Old**: `export {OptimizationUnion}`
  - **New**: `type OptimizationUnion = boolean | OptimizationClass`

#### `FileReplacement`
  - Removed members: replaceWith, src
  - **Old**: `interface FileReplacement { replace?: string; replaceWith?: string; src?: string; with?: string; }`
  - **New**: `interface FileReplacement { replace: string; with: string; }`

#### `statsWarningsToString`
  - Parameters changed: json: StatsCompilation, statsConfig: any -> json: StatsCompilation, statsConfig: WebpackStatsOptions
  - **Old**: `function statsWarningsToString(json: StatsCompilation, statsConfig: any): string`
  - **New**: `function statsWarningsToString(json: StatsCompilation, statsConfig: WebpackStatsOptions): string`

#### `statsErrorsToString`
  - Parameters changed: json: StatsCompilation, statsConfig: any -> json: StatsCompilation, statsConfig: WebpackStatsOptions
  - **Old**: `function statsErrorsToString(json: StatsCompilation, statsConfig: any): string`
  - **New**: `function statsErrorsToString(json: StatsCompilation, statsConfig: WebpackStatsOptions): string`

#### `ServerBuilderOutput`
  - Type changed from 'export' to 'type'
  - Signature modified
  - **Old**: `export {ServerBuilderOutput}`
  - **New**: `type ServerBuilderOutput = BuilderOutput & { baseOutputPath: string`

#### `Schema`
  - Added members: allowedCommonJsDependencies, aot
  - Removed members: project
  - **Old**: `interface Schema { /** * The file path for the ng-packagr configuration file, relative to the current workspace. */ project: string; /** * The full path for the TypeScript configuration file, relative to the current wor... }`
  - **New**: `interface Schema { /** * A list of CommonJS packages that are allowed to be used without a build time warning. */ allowedCommonJsDependencies?: string[]; /** * Build using Ahead of Time compilation. */ aot?: boolean; /*... }`

#### `SourceMapClass`
  - Added members: hidden
  - Removed members: vendor
  - **Old**: `interface SourceMapClass { /** * Output source maps for all scripts. */ scripts?: boolean; /** * Output source maps for all styles. */ styles?: boolean; /** * Resolve vendor packages source maps. */ vendor?: boolean; }`
  - **New**: `interface SourceMapClass { /** * Output source maps used for error reporting tools. */ hidden?: boolean; /** * Output source maps for all scripts. */ scripts?: boolean; /** * Output source maps for all styles. */ styles?: boole... }`

#### `InlineOptions`
  - Removed members: es5
  - **Old**: `interface InlineOptions { filename: string; code: string; map?: string; es5: boolean; outputPath: string; missingTranslation?: 'warning' | 'error' | 'ignore'; setLocale?: boolean; }`
  - **New**: `interface InlineOptions { filename: string; code: string; map?: string; outputPath: string; missingTranslation?: 'warning' | 'error' | 'ignore'; setLocale?: boolean; }`

#### `getSupportedBrowsers`
  - Parameters changed: projectRoot: string -> projectRoot: string, logger: logging.LoggerApi
  - **Old**: `function getSupportedBrowsers(projectRoot: string): string[]`
  - **New**: `function getSupportedBrowsers(projectRoot: string, logger: logging.LoggerApi): string[]`

#### `DevServerBuilderOptions`
  - Type changed from 'export' to 'type'
  - Signature modified
  - **Old**: `export {DevServerBuilderOptions}`
  - **New**: `type DevServerBuilderOptions = Schema`


# API Changes of Package: @angular/animations
## Version: 14.2.11 → 15.2.10

### Summary Statistics
- Total exports (old): 17
- Total exports (new): 17
- Added: 0
- Removed: 0
- Modified: 0
- Unchanged: 17


# API Changes of Package: @angular/cli
## Version: 14.0.0 → 15.2.11

### Summary Statistics
- Total exports (old): 83
- Total exports (new): 92
- Added: 14
- Removed: 5
- Modified: 12
- Unchanged: 66

### ✅ Added Exports
- `Analytics`
- `CommandConfig`
- `CommandModuleConstructor`
- `CommandNames`
- `CommitUnion`
- `InsertionIndex`
- `JSONPath`
- `NgAddSaveDependency`
- `Options`
- `OtherOptions`
- `PrimitiveTypes`
- `addCommandModuleToYargs`
- `assertIsError`
- `getAnalyticsUserId`

### ❌ Removed Exports (Breaking Changes)
- `AnalyticsSharing`
- `createAnalytics`
- `createGlobalSettings`
- `getAnalytics`
- `getSharedAnalytics`

### ⚠️ Modified Exports (Potential Breaking Changes)

#### `hasGlobalCliInstall`
  - Return type changed: Promise<boolean | undefined> -> Promise<boolean>
  - **Old**: `function hasGlobalCliInstall(): Promise<boolean | undefined>`
  - **New**: `function hasGlobalCliInstall(): Promise<boolean>`

#### `getWorkspace`
  - Parameters changed: level?: 'local' | 'global' -> level: 'local' | 'global'
  - **Old**: `function getWorkspace(level?: 'local' | 'global'): Promise<AngularWorkspace | undefined>`
  - **New**: `function getWorkspace(level: 'local' | 'global'): Promise<AngularWorkspace | undefined>`

#### `AngularResolverOptionsSchema`
  - Added members: functional
  - Removed members: name
  - **Old**: `interface AngularResolverOptionsSchema { /** * When true (the default), creates the new files at the top level of the current project. */ flat?: boolean; /** * The name of the new resolver. */ name: string; /** * The path at which to create ... }`
  - **New**: `interface AngularResolverOptionsSchema { /** * When true (the default), creates the new files at the top level of the current project. */ flat?: boolean; /** * Creates the resolver as a `ResolveFn`. */ functional?: boolean; /** * The name of... }`

#### `getAnalyticsInfoString`
  - Parameters changed:  -> context: CommandContext
  - **Old**: `function getAnalyticsInfoString(): Promise<string>`
  - **New**: `function getAnalyticsInfoString(context: CommandContext): Promise<string>`

#### `getWorkspaceRaw`
  - Return type changed: [JSONFile | null, string | null] -> Promise<[JSONFile | null, string | null]>
  - **Old**: `function getWorkspaceRaw(level?: 'local' | 'global'): [JSONFile | null, string | null]`
  - **New**: `function getWorkspaceRaw(level?: 'local' | 'global'): Promise<[JSONFile | null, string | null]>`

#### `PackageManifest`
  - Added members: deprecated
  - **Old**: `interface PackageManifest {  }`
  - **New**: `interface PackageManifest { deprecated?: boolean; }`

#### `AngularGuardOptionsSchema`
  - Added members: functional
  - Removed members: implements
  - **Old**: `interface AngularGuardOptionsSchema { /** * When true (the default), creates the new files at the top level of the current project. */ flat?: boolean; /** * Specifies which interfaces to implement. */ implements?: Implement[]; /** * The n... }`
  - **New**: `interface AngularGuardOptionsSchema { /** * When true (the default), creates the new files at the top level of the current project. */ flat?: boolean; /** * Specifies whether to generate a guard as a function. */ functional?: boolean; /**... }`

#### `CommitObject`
  - Added members: property
  - **Old**: `interface CommitObject { email: string; message?: string; name: string; }`
  - **New**: `interface CommitObject { email: string; message?: string; name: string; [property: string]: any; }`

#### `validateWorkspace`
  - Parameters changed: data: json.JsonObject -> data: json.JsonObject, isGlobal: boolean
  - **Old**: `function validateWorkspace(data: json.JsonObject): Promise<void>`
  - **New**: `function validateWorkspace(data: json.JsonObject, isGlobal: boolean): Promise<void>`

#### `CliOptions`
  - Removed members: analyticsSharing
  - **Old**: `interface CliOptions { /** * Share anonymous usage data with the Angular Team at Google. */ analytics?: Analytics; analyticsSharing?: AnalyticsSharing; /** * Control disk cache. */ cache?: Cache; /** * The default schematic... }`
  - **New**: `interface CliOptions { /** * Share pseudonymous usage data with the Angular Team at Google. */ analytics?: Analytics; /** * Control disk cache. */ cache?: Cache; /** * The default schematics collection to use. */ defaultCol... }`

#### `promptAnalytics`
  - Parameters changed: global: boolean, force?: boolean -> context: CommandContext, global: boolean, force?: boolean
  - **Old**: `function promptAnalytics(global: boolean, force?: boolean): Promise<boolean>`
  - **New**: `function promptAnalytics(context: CommandContext, global: boolean, force?: boolean): Promise<boolean>`

#### `AngularInterceptorOptionsSchema`
  - Added members: functional
  - Removed members: name
  - **Old**: `interface AngularInterceptorOptionsSchema { /** * When true (the default), creates files at the top level of the project. */ flat?: boolean; /** * The name of the interceptor. */ name: string; /** * The path at which to create the interceptor, ... }`
  - **New**: `interface AngularInterceptorOptionsSchema { /** * When true (the default), creates files at the top level of the project. */ flat?: boolean; /** * Creates the interceptor as a `HttpInterceptorFn`. */ functional?: boolean; /** * The name of the ... }`


# API Changes of Package: @angular/common
## Version: 14.2.11 → 15.2.10

### Summary Statistics
- Total exports (old): 67
- Total exports (new): 79
- Added: 12
- Removed: 0
- Modified: 0
- Unchanged: 67

### ✅ Added Exports
- `DATE_PIPE_DEFAULT_OPTIONS`
- `provideHttpClient`
- `provideHttpClientTesting`
- `provideLocationMocks`
- `withInterceptors`
- `withInterceptorsFromDi`
- `withJsonpSupport`
- `withNoXsrfProtection`
- `withRequestsMadeViaParent`
- `withXsrfConfiguration`
- `ɵHttpInterceptingHandler`
- `ɵHttpInterceptorHandler`


# API Changes of Package: @angular/compiler
## Version: 14.2.11 → 15.2.10

### Summary Statistics
- Total exports (old): 177
- Total exports (new): 177
- Added: 0
- Removed: 0
- Modified: 0
- Unchanged: 177


# API Changes of Package: @angular/compiler-cli
## Version: 14.0.0 → 15.2.10

### Summary Statistics
- Total exports (old): 766
- Total exports (new): 846
- Added: 91
- Removed: 11
- Modified: 30
- Unchanged: 725

### ✅ Added Exports
- `AnalyzeEntryPointsFn`
- `AssignmentStatement`
- `BrandedPath`
- `ClassDeclaration`
- `CompilationTicket`
- `CompileFactoryFn`
- `CompileFn`
- `Completion`
- `ComponentMetadataResolvedFields`
- `ComponentResolutionData`
- `ComponentScope`
- `ConfigurationHost`
- `ConstantScopePath`
- `ConstructorDeps`
- `CreateCompileFn`
- `CreateTaskCompletedCallback`
- `Declaration`
- `DeclarationNode`
- `DecorateHelperEntry`
- `DecorationAnalyses`
- `Decorator`
- `DecoratorIdentifier`
- `EmitOptions`
- `EntryPointFormat`
- `EntryPointJsonProperty`
- `EntryPointPaths`
- `EnumMemberAssignment`
- `ExtendedCompilerHostMethods`
- `GetEntryPointResult`
- `GetSourceFileFn`
- `HostDirectiveMeta`
- `HostDirectivesResolver`
- `HrTime`
- `InjectableMeta`
- `JsonPrimitive`
- `JsonValue`
- `MessageFromWorker`
- `MessageToWorker`
- `MetadataReaderWithIndex`
- `ModuleWithProvidersAnalyses`
- `NamespacedIdentifier`
- `NewEntryPointPropertiesMap`
- `NgModuleIndex`
- `NgTemplateDiagnostic`
- `OptionalNgccOptionKeys`
- `OptionalNgccOptions`
- `PackageJsonChange`
- `PackageJsonFormatProperties`
- `PackageJsonPropertyPositioning`
- `ParamInfo`
- ... and 41 more

### ❌ Removed Exports (Breaking Changes)
- `DirectiveInScope`
- `InjectableClassRegistry`
- `PipeInScope`
- `checkIfClassIsExported`
- `checkIfGenericTypesAreUnbound`
- `checkInheritanceOfDirective`
- `getClusterWorkerScriptPath`
- `getLockFilePath`
- `getLockFileUnlockerScriptPath`
- `readStringMapType`
- `tsUpdateTypeParameterDeclaration`

### ⚠️ Modified Exports (Potential Breaking Changes)

#### `ReferenceEmitResult`
  - Type changed from 'export' to 'type'
  - Signature modified
  - **Old**: `export {ReferenceEmitResult}`
  - **New**: `type ReferenceEmitResult = EmittedReference | FailedEmitResult`

#### `Trait`
  - Type changed from 'export' to 'type'
  - Signature modified
  - **Old**: `export {Trait}`
  - **New**: `type Trait = PendingTrait<D, A, S, R> | SkippedTrait<D, A, S, R> | AnalyzedTrait<D, A, S, R> | ResolvedTrait<D, A, S, R>`

#### `TestOnlyOptions`
  - Added members: _enableTemplateTypeChecker
  - **Old**: `interface TestOnlyOptions { /** * An option to enable ngtsc's internal performance tracing. * * This should be a path to a JSON file where trace information will be written. This is sensitive * to the compiler's working director... }`
  - **New**: `interface TestOnlyOptions { /** * Enable the Language Service APIs for template type-checking for tests. */ _enableTemplateTypeChecker?: boolean; /** * An option to enable ngtsc's internal performance tracing. * * This should be... }`

#### `UnaryOperator`
  - Type changed from 'export' to 'type'
  - Signature modified
  - **Old**: `export {UnaryOperator}`
  - **New**: `type UnaryOperator = '+' | '-' | '!'`

#### `ForeignFunctionResolver`
  - Type changed from 'export' to 'type'
  - Signature modified
  - **Old**: `export {ForeignFunctionResolver}`
  - **New**: `type ForeignFunctionResolver = (fn: Reference<ts.FunctionDeclaration | ts.MethodDeclaration | ts.FunctionExpression>, callExpr: ts.CallExpression, resolve: (expr: ts.Expression) => ResolvedValue, unresolvable: DynamicValue) => Reso...`

#### `ImportedFile`
  - Type changed from 'export' to 'type'
  - Signature modified
  - **Old**: `export {ImportedFile}`
  - **New**: `type ImportedFile = ts.SourceFile | 'unknown' | null`

#### `LogicalProjectPath`
  - Type changed from 'export' to 'type'
  - Signature modified
  - **Old**: `export {LogicalProjectPath}`
  - **New**: `type LogicalProjectPath = BrandedPath<'LogicalProjectPath'>`

#### `requiresInlineTypeCheckBlock`
  - Parameters changed: node: ClassDeclaration<ts.ClassDeclaration>, env: ReferenceEmitEnvironment, usedPipes: Map<string, Reference<ClassDeclaration<ts.ClassDeclaration>>>, reflector: ReflectionHost -> ref: Reference<ClassDeclaration<ts.ClassDeclaration>>, env: ReferenceEmitEnvironment, usedPipes: Reference<ClassDeclaration<ts.ClassDeclaration>>[], reflector: ReflectionHost
  - **Old**: `function requiresInlineTypeCheckBlock(node: ClassDeclaration<ts.ClassDeclaration>, env: ReferenceEmitEnvironment, usedPipes: Map<string, Reference<ClassDeclaration<ts.ClassDeclaration>>>, reflector: ReflectionHost): TcbInliningRequirement`
  - **New**: `function requiresInlineTypeCheckBlock(ref: Reference<ClassDeclaration<ts.ClassDeclaration>>, env: ReferenceEmitEnvironment, usedPipes: Reference<ClassDeclaration<ts.ClassDeclaration>>[], reflector: ReflectionHost): TcbInliningRequirement`

#### `PipeHandlerData`
  - Added members: decorator
  - **Old**: `interface PipeHandlerData { meta: R3PipeMetadata; classMetadata: R3ClassMetadata | null; pipeNameExpr: ts.Expression; }`
  - **New**: `interface PipeHandlerData { meta: R3PipeMetadata; classMetadata: R3ClassMetadata | null; pipeNameExpr: ts.Expression; decorator: ts.Decorator | null; }`

#### `BindingPropertyName`
  - Type changed from 'export' to 'type'
  - Signature modified
  - **Old**: `export {BindingPropertyName}`
  - **New**: `type BindingPropertyName = string`

#### `ClassPropertyName`
  - Type changed from 'export' to 'type'
  - Signature modified
  - **Old**: `export {ClassPropertyName}`
  - **New**: `type ClassPropertyName = string`

#### `BinaryOperator`
  - Type changed from 'export' to 'type'
  - Signature modified
  - **Old**: `export {BinaryOperator}`
  - **New**: `type BinaryOperator = '&&' | '>' | '>=' | '&' | '/' | '==' | '===' | '<' | '<=' | '-' | '%' | '*' | '!=' | '!==' | '||' | '+' | '??'`

#### `flattenInheritedDirectiveMetadata`
  - Return type changed: DirectiveMeta -> DirectiveMeta | null
  - **Old**: `function flattenInheritedDirectiveMetadata(reader: MetadataReader, dir: Reference<ClassDeclaration>): DirectiveMeta`
  - **New**: `function flattenInheritedDirectiveMetadata(reader: MetadataReader, dir: Reference<ClassDeclaration>): DirectiveMeta | null`

#### `RecordWrappedNodeFn`
  - Type changed from 'export' to 'type'
  - Signature modified
  - **Old**: `export {RecordWrappedNodeFn}`
  - **New**: `type RecordWrappedNodeFn = (node: o.WrappedNodeExpr<TExpression>) => void`

#### `extractDirectiveMetadata`
  - Parameters changed: clazz: ClassDeclaration, decorator: Readonly<Decorator | null>, reflector: ReflectionHost, evaluator: PartialEvaluator, isCore: boolean, flags: HandlerFlags, annotateForClosureCompiler: boolean, defaultSelector?: string | null -> clazz: ClassDeclaration, decorator: Readonly<Decorator | null>, reflector: ReflectionHost, evaluator: PartialEvaluator, refEmitter: ReferenceEmitter, referencesRegistry: ReferencesRegistry, isCore: boolean, flags: HandlerFlags, annotateForClosureCompiler: boolean, defaultSelector?: string | null
  - **Old**: `function extractDirectiveMetadata(clazz: ClassDeclaration, decorator: Readonly<Decorator | null>, reflector: ReflectionHost, evaluator: PartialEvaluator, isCore: boolean, flags: HandlerFlags, annotateForClosureCompiler: boolean, defaultSelector?: string | null): `
  - **New**: `function extractDirectiveMetadata(clazz: ClassDeclaration, decorator: Readonly<Decorator | null>, reflector: ReflectionHost, evaluator: PartialEvaluator, refEmitter: ReferenceEmitter, referencesRegistry: ReferencesRegistry, isCore: boolean, flags: HandlerFlags, annotateForClosureCompiler: boolean, defaultSelector?: string | null): `

#### `VariableDeclarationType`
  - Type changed from 'export' to 'type'
  - Signature modified
  - **Old**: `export {VariableDeclarationType}`
  - **New**: `type VariableDeclarationType = 'const' | 'let' | 'var'`

#### `AbsoluteFsPath`
  - Type changed from 'export' to 'type'
  - Signature modified
  - **Old**: `export {AbsoluteFsPath}`
  - **New**: `type AbsoluteFsPath = BrandedPath<'AbsoluteFsPath'>`

#### `PathString`
  - Type changed from 'export' to 'type'
  - Signature modified
  - **Old**: `export {PathString}`
  - **New**: `type PathString = string | AbsoluteFsPath | PathSegment`

#### `DirectiveMeta`
  - Added members: matchSource
  - Removed members: queries, selector
  - **Old**: `interface DirectiveMeta { kind: MetaKind.Directive; ref: Reference<ClassDeclaration>; /** * Unparsed selector of the directive, or null if the directive does not have a selector. */ selector: string | null; queries: string[]; ... }`
  - **New**: `interface DirectiveMeta { kind: MetaKind.Directive; /** Way in which the directive was matched. */ matchSource: MatchSource; ref: Reference<ClassDeclaration>; /** * Unparsed selector of the directive, or null if the directive ... }`

#### `PathSegment`
  - Type changed from 'export' to 'type'
  - Signature modified
  - **Old**: `export {PathSegment}`
  - **New**: `type PathSegment = BrandedPath<'PathSegment'>`

#### `NgccOptions`
  - Type changed from 'export' to 'type'
  - Signature modified
  - **Old**: `export {NgccOptions}`
  - **New**: `type NgccOptions = AsyncNgccOptions | SyncNgccOptions`

#### `getDirectiveDiagnostics`
  - Parameters changed: node: ClassDeclaration, reader: MetadataReader, evaluator: PartialEvaluator, reflector: ReflectionHost, scopeRegistry: LocalModuleScopeRegistry, kind: string -> node: ClassDeclaration, injectableRegistry: InjectableClassRegistry, evaluator: PartialEvaluator, reflector: ReflectionHost, scopeRegistry: LocalModuleScopeRegistry, strictInjectionParameters: boolean, kind: 'Directive' | 'Component'
  - **Old**: `function getDirectiveDiagnostics(node: ClassDeclaration, reader: MetadataReader, evaluator: PartialEvaluator, reflector: ReflectionHost, scopeRegistry: LocalModuleScopeRegistry, kind: string): ts.Diagnostic[] | null`
  - **New**: `function getDirectiveDiagnostics(node: ClassDeclaration, injectableRegistry: InjectableClassRegistry, evaluator: PartialEvaluator, reflector: ReflectionHost, scopeRegistry: LocalModuleScopeRegistry, strictInjectionParameters: boolean, kind: 'Directive' | 'Component'): ts.Diagnostic[] | null`

#### `PipeMeta`
  - Added members: decorator
  - **Old**: `interface PipeMeta { kind: MetaKind.Pipe; ref: Reference<ClassDeclaration>; name: string; nameExpr: ts.Expression | null; isStandalone: boolean; }`
  - **New**: `interface PipeMeta { kind: MetaKind.Pipe; ref: Reference<ClassDeclaration>; name: string; nameExpr: ts.Expression | null; isStandalone: boolean; decorator: ts.Decorator | null; }`

#### `TypeCheckableDirectiveMeta`
  - Added members: decorator, hostDirectives, isStandalone
  - **Old**: `interface TypeCheckableDirectiveMeta { ref: Reference<ClassDeclaration>; queries: string[]; inputs: ClassPropertyMapping; outputs: ClassPropertyMapping; }`
  - **New**: `interface TypeCheckableDirectiveMeta { ref: Reference<ClassDeclaration>; queries: string[]; inputs: ClassPropertyMapping; outputs: ClassPropertyMapping; isStandalone: boolean; hostDirectives: HostDirectiveMeta[] | null; decorator: ts.Decor... }`

#### `IncrementalState`
  - Type changed from 'export' to 'type'
  - Signature modified
  - **Old**: `export {IncrementalState}`
  - **New**: `type IncrementalState = AnalyzedIncrementalState | DeltaIncrementalState | FreshIncrementalState`

#### `PathMappings`
  - Type changed from 'export' to 'type'
  - Signature modified
  - **Old**: `export {PathMappings}`
  - **New**: `type PathMappings = { baseUrl: string`

#### `MiscOptions`
  - Added members: compileNonExportedClasses
  - Removed members: enableIvy
  - **Old**: `interface MiscOptions { /** * Whether the compiler should avoid generating code for classes that haven't been exported. * This is only active when building with `enableIvy: true`. Defaults to `true`. */ compileNonExportedCla... }`
  - **New**: `interface MiscOptions { /** * Whether the compiler should avoid generating code for classes that haven't been exported. * Defaults to `true`. */ compileNonExportedClasses?: boolean; /** * Disable TypeScript Version Check. */... }`

#### `parseTemplateDeclaration`
  - Parameters changed: decorator: Decorator, component: Map<string, ts.Expression>, containingFile: string, evaluator: PartialEvaluator, resourceLoader: ResourceLoader, defaultPreserveWhitespaces: boolean -> node: ClassDeclaration, decorator: Decorator, component: Map<string, ts.Expression>, containingFile: string, evaluator: PartialEvaluator, depTracker: DependencyTracker | null, resourceLoader: ResourceLoader, defaultPreserveWhitespaces: boolean
  - **Old**: `function parseTemplateDeclaration(decorator: Decorator, component: Map<string, ts.Expression>, containingFile: string, evaluator: PartialEvaluator, resourceLoader: ResourceLoader, defaultPreserveWhitespaces: boolean): TemplateDeclaration`
  - **New**: `function parseTemplateDeclaration(node: ClassDeclaration, decorator: Decorator, component: Map<string, ts.Expression>, containingFile: string, evaluator: PartialEvaluator, depTracker: DependencyTracker | null, resourceLoader: ResourceLoader, defaultPreserveWhitespaces: boolean): TemplateDeclaration`

#### `TemplateTypeChecker`
  - Type changed from 'interface' to 'export'
  - Signature modified
  - **Old**: `interface TemplateTypeChecker { /** * Retrieve the template in use for the given component. */ getTemplate(component: ts.ClassDeclaration): TmplAstNode[] | null; /** * Get all `ts.Diagnostic`s currently available for the given `ts.S... }`
  - **New**: `export {TemplateTypeChecker}`

#### `AsyncNgccOptions`
  - Type changed from 'export' to 'type'
  - Signature modified
  - **Old**: `export {AsyncNgccOptions}`
  - **New**: `type AsyncNgccOptions = Omit<SyncNgccOptions, 'async'> & { async: true`


# API Changes of Package: @angular/core
## Version: 14.2.11 → 15.2.10

### Summary Statistics
- Total exports (old): 280
- Total exports (new): 245
- Added: 7
- Removed: 42
- Modified: 3
- Unchanged: 235

### ✅ Added Exports
- `isStandalone`
- `ɵconvertToBitFlags`
- `ɵisEnvironmentProviders`
- `ɵisNgModule`
- `ɵɵdefineComponent`
- `ɵɵdefineDirective`
- `ɵɵvalidateIframeAttribute`

### ❌ Removed Exports (Breaking Changes)
- `ImportManagerUpdateRecorder`
- `MigratableNode`
- `NgDecorator`
- `ResolvedTemplate`
- `UpdateRecorder`
- `canMigrateFile`
- `closestNode`
- `computeLineStartsMap`
- `createMigrationCompilerHost`
- `createMigrationProgram`
- `findBaseClassDeclarations`
- `findExpressionsToMigrate`
- `findImportSpecifier`
- `findParentClassDeclaration`
- `getAngularDecorators`
- `getBaseTypeIdentifiers`
- `getCallDecoratorImport`
- `getImportOfIdentifier`
- `getImportSpecifier`
- `getLineAndCharacterFromPosition`
- `getProjectTsConfigPaths`
- `getPropertyNameText`
- `getValueSymbolOfDeclaration`
- `hasExplicitConstructor`
- `hasModifier`
- `hasOneOfTypes`
- `hasPropertyNameText`
- `isFunctionLikeDeclaration`
- `isNullCheck`
- `isNullableType`
- `isReferenceToImport`
- `isSafeAccess`
- `loadCompilerCliMigrationsModule`
- `loadEsmModule`
- `migrateEntryComponentsUsages`
- `migrateFile`
- `parseTsconfigFile`
- `replaceImport`
- `unwrapExpression`
- `ɵisDefaultChangeDetectionStrategy`
- `ɵisListLikeIterable`
- `ɵisStandalone`

### ⚠️ Modified Exports (Potential Breaking Changes)

#### `ɵinternalCreateApplication`
  - Parameters changed: config: {
    rootComponent?: Type<unknown>;
    appProviders?: Array<Provider | ImportedNgModuleProviders>;
    platformProviders?: Provider[];
} -> config: {
    rootComponent?: Type<unknown>;
    appProviders?: Array<Provider | EnvironmentProviders>;
    platformProviders?: Provider[];
}
  - **Old**: `function ɵinternalCreateApplication(config: {
    rootComponent?: Type<unknown>;
    appProviders?: Array<Provider | ImportedNgModuleProviders>;
    platformProviders?: Provider[];
}): Promise<ApplicationRef>`
  - **New**: `function ɵinternalCreateApplication(config: {
    rootComponent?: Type<unknown>;
    appProviders?: Array<Provider | EnvironmentProviders>;
    platformProviders?: Provider[];
}): Promise<ApplicationRef>`

#### `createEnvironmentInjector`
  - Parameters changed: providers: Array<Provider | ImportedNgModuleProviders>, parent: EnvironmentInjector, debugName?: string | null -> providers: Array<Provider | EnvironmentProviders>, parent: EnvironmentInjector, debugName?: string | null
  - **Old**: `function createEnvironmentInjector(providers: Array<Provider | ImportedNgModuleProviders>, parent: EnvironmentInjector, debugName?: string | null): EnvironmentInjector`
  - **New**: `function createEnvironmentInjector(providers: Array<Provider | EnvironmentProviders>, parent: EnvironmentInjector, debugName?: string | null): EnvironmentInjector`

#### `importProvidersFrom`
  - Return type changed: ImportedNgModuleProviders -> EnvironmentProviders
  - **Old**: `function importProvidersFrom(...sources: ImportProvidersSource[]): ImportedNgModuleProviders`
  - **New**: `function importProvidersFrom(...sources: ImportProvidersSource[]): EnvironmentProviders`


# API Changes of Package: @angular/forms
## Version: 14.2.11 → 15.2.10

### Summary Statistics
- Total exports (old): 70
- Total exports (new): 61
- Added: 1
- Removed: 10
- Modified: 0
- Unchanged: 60

### ✅ Added Exports
- `CALL_SET_DISABLED_STATE`

### ❌ Removed Exports (Breaking Changes)
- `CHECKBOX_VALUE_ACCESSOR`
- `NUMBER_VALUE_ACCESSOR`
- `RADIO_VALUE_ACCESSOR`
- `RANGE_VALUE_ACCESSOR`
- `SELECT_MULTIPLE_VALUE_ACCESSOR`
- `SELECT_VALUE_ACCESSOR`
- `controlNameBinding`
- `formControlBinding`
- `formDirectiveProvider`
- `formGroupNameProvider`


# API Changes of Package: @angular/platform-browser
## Version: 14.2.11 → 15.2.10

### Summary Statistics
- Total exports (old): 15
- Total exports (new): 15
- Added: 0
- Removed: 0
- Modified: 1
- Unchanged: 14

### ⚠️ Modified Exports (Potential Breaking Changes)

#### `ɵflattenStyles`
  - Parameters changed: compId: string, styles: Array<any | any[]>, target: string[] -> compId: string, styles: Array<string | string[]>
  - **Old**: `function ɵflattenStyles(compId: string, styles: Array<any | any[]>, target: string[]): string[]`
  - **New**: `function ɵflattenStyles(compId: string, styles: Array<string | string[]>): string[]`


# API Changes of Package: @angular/platform-browser-dynamic
## Version: 14.2.11 → 15.2.10

### Summary Statistics
- Total exports (old): 0
- Total exports (new): 0
- Added: 0
- Removed: 0
- Modified: 0
- Unchanged: 0


# API Changes of Package: @angular/router
## Version: 14.2.11 → 15.2.10

### Summary Statistics
- Total exports (old): 30
- Total exports (new): 28
- Added: 1
- Removed: 3
- Modified: 1
- Unchanged: 26

### ✅ Added Exports
- `withHashLocation`

### ❌ Removed Exports (Breaking Changes)
- `myHero`
- `setupTestingRouterInternal`
- `ɵassignExtraOptionsToRouter`

### ⚠️ Modified Exports (Potential Breaking Changes)

#### `provideRouter`
  - Return type changed: Provider[] -> EnvironmentProviders
  - **Old**: `function provideRouter(routes: Routes, ...features: RouterFeatures[]): Provider[]`
  - **New**: `function provideRouter(routes: Routes, ...features: RouterFeatures[]): EnvironmentProviders`


## No fixes were applied
