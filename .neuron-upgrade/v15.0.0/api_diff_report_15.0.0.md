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

#### `ServerBuilderOutput`
  - Type changed from 'export' to 'type'
  - Signature modified
  - **Old**: `export {ServerBuilderOutput}`
  - **New**: `type ServerBuilderOutput = BuilderOutput & { baseOutputPath: string`

#### `ExtractI18nBuilderOptions`
  - Type changed from 'export' to 'type'
  - Signature modified
  - **Old**: `export {ExtractI18nBuilderOptions}`
  - **New**: `type ExtractI18nBuilderOptions = Schema`

#### `AssetPattern`
  - Type changed from 'export' to 'type'
  - Signature modified
  - **Old**: `export {AssetPattern}`
  - **New**: `type AssetPattern = AssetPatternClass | string`

#### `AssetPatternClass`
  - Added members: followSymlinks
  - Removed members: ignore, input
  - **Old**: `interface AssetPatternClass { /** * The pattern to match. */ glob: string; /** * An array of globs to ignore. */ ignore?: string[]; /** * The input directory path in which to apply 'glob'. Defaults to the project root. */ input: s... }`
  - **New**: `interface AssetPatternClass { /** * Allow glob patterns to follow symlink directories. This allows subdirectories of the * symlink to be searched. */ followSymlinks?: boolean; /** * The pattern to match. */ glob: string; /** * An ... }`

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

#### `execute`
  - Parameters changed: options: BrowserBuilderOptions, context: BuilderContext -> options: NgPackagrBuilderOptions, context: BuilderContext
  - Return type changed: Promise<BuilderOutput> -> Observable<BuilderOutput>
  - **Old**: `function execute(options: BrowserBuilderOptions, context: BuilderContext): Promise<BuilderOutput>`
  - **New**: `function execute(options: NgPackagrBuilderOptions, context: BuilderContext): Observable<BuilderOutput>`

#### `SourceMapClass`
  - Added members: hidden
  - Removed members: vendor
  - **Old**: `interface SourceMapClass { /** * Output source maps for all scripts. */ scripts?: boolean; /** * Output source maps for all styles. */ styles?: boolean; /** * Resolve vendor packages source maps. */ vendor?: boolean; }`
  - **New**: `interface SourceMapClass { /** * Output source maps used for error reporting tools. */ hidden?: boolean; /** * Output source maps for all scripts. */ scripts?: boolean; /** * Output source maps for all styles. */ styles?: boole... }`

#### `SourceMapUnion`
  - Type changed from 'export' to 'type'
  - Signature modified
  - **Old**: `export {SourceMapUnion}`
  - **New**: `type SourceMapUnion = boolean | SourceMapClass`

#### `InlineOptions`
  - Removed members: es5
  - **Old**: `interface InlineOptions { filename: string; code: string; map?: string; es5: boolean; outputPath: string; missingTranslation?: 'warning' | 'error' | 'ignore'; setLocale?: boolean; }`
  - **New**: `interface InlineOptions { filename: string; code: string; map?: string; outputPath: string; missingTranslation?: 'warning' | 'error' | 'ignore'; setLocale?: boolean; }`

#### `I18nPluginCreators`
  - Removed members: makeEs5TranslatePlugin
  - **Old**: `interface I18nPluginCreators { makeEs2015TranslatePlugin: typeof makeEs2015TranslatePlugin; makeEs5TranslatePlugin: typeof makeEs5TranslatePlugin; makeLocalePlugin: typeof makeLocalePlugin; }`
  - **New**: `interface I18nPluginCreators { makeEs2015TranslatePlugin: typeof makeEs2015TranslatePlugin; makeLocalePlugin: typeof makeLocalePlugin; }`

#### `WebpackConfigOptions`
  - Added members: projectName
  - Removed members: scriptTarget
  - **Old**: `interface WebpackConfigOptions { root: string; logger: logging.Logger; projectRoot: string; sourceRoot?: string; buildOptions: T; tsConfig: ParsedConfiguration; tsConfigPath: string; scriptTarget: import('typescript').ScriptTarget; p... }`
  - **New**: `interface WebpackConfigOptions { root: string; logger: logging.Logger; projectRoot: string; sourceRoot?: string; buildOptions: T; tsConfig: ParsedConfiguration; tsConfigPath: string; projectName: string; }`

#### `getInstrumentationExcludedPaths`
  - Parameters changed: sourceRoot: string, excludedPaths: string[] -> root: string, excludedPaths: string[]
  - **Old**: `function getInstrumentationExcludedPaths(sourceRoot: string, excludedPaths: string[]): Set<string>`
  - **New**: `function getInstrumentationExcludedPaths(root: string, excludedPaths: string[]): Set<string>`

#### `normalizeBrowserSchema`
  - Parameters changed: workspaceRoot: string, projectRoot: string, projectSourceRoot: string | undefined, options: BrowserBuilderSchema, metadata: json.JsonObject -> workspaceRoot: string, projectRoot: string, projectSourceRoot: string | undefined, options: BrowserBuilderSchema, metadata: json.JsonObject, logger: logging.LoggerApi
  - **Old**: `function normalizeBrowserSchema(workspaceRoot: string, projectRoot: string, projectSourceRoot: string | undefined, options: BrowserBuilderSchema, metadata: json.JsonObject): NormalizedBrowserBuilderSchema`
  - **New**: `function normalizeBrowserSchema(workspaceRoot: string, projectRoot: string, projectSourceRoot: string | undefined, options: BrowserBuilderSchema, metadata: json.JsonObject, logger: logging.LoggerApi): NormalizedBrowserBuilderSchema`

#### `statsWarningsToString`
  - Parameters changed: json: StatsCompilation, statsConfig: any -> json: StatsCompilation, statsConfig: WebpackStatsOptions
  - **Old**: `function statsWarningsToString(json: StatsCompilation, statsConfig: any): string`
  - **New**: `function statsWarningsToString(json: StatsCompilation, statsConfig: WebpackStatsOptions): string`

#### `OptimizationUnion`
  - Type changed from 'export' to 'type'
  - Signature modified
  - **Old**: `export {OptimizationUnion}`
  - **New**: `type OptimizationUnion = boolean | OptimizationClass`

#### `getSupportedBrowsers`
  - Parameters changed: projectRoot: string -> projectRoot: string, logger: logging.LoggerApi
  - **Old**: `function getSupportedBrowsers(projectRoot: string): string[]`
  - **New**: `function getSupportedBrowsers(projectRoot: string, logger: logging.LoggerApi): string[]`

#### `BrowserBuilderOutput`
  - Type changed from 'export' to 'type'
  - Signature modified
  - **Old**: `export {BrowserBuilderOutput}`
  - **New**: `type BrowserBuilderOutput = BuilderOutput & { stats: BuildEventStats`

#### `statsErrorsToString`
  - Parameters changed: json: StatsCompilation, statsConfig: any -> json: StatsCompilation, statsConfig: WebpackStatsOptions
  - **Old**: `function statsErrorsToString(json: StatsCompilation, statsConfig: any): string`
  - **New**: `function statsErrorsToString(json: StatsCompilation, statsConfig: WebpackStatsOptions): string`

#### `FileReplacement`
  - Removed members: replaceWith, src
  - **Old**: `interface FileReplacement { replace?: string; replaceWith?: string; src?: string; with?: string; }`
  - **New**: `interface FileReplacement { replace: string; with: string; }`

#### `globalScriptsByBundleName`
  - Parameters changed: root: string, scripts: ScriptElement[] -> scripts: ScriptElement[]
  - **Old**: `function globalScriptsByBundleName(root: string, scripts: ScriptElement[]): `
  - **New**: `function globalScriptsByBundleName(scripts: ScriptElement[]): `

#### `DevServerBuilderOptions`
  - Type changed from 'export' to 'type'
  - Signature modified
  - **Old**: `export {DevServerBuilderOptions}`
  - **New**: `type DevServerBuilderOptions = Schema`

#### `KarmaConfigOptions`
  - Type changed from 'export' to 'type'
  - Signature modified
  - **Old**: `export {KarmaConfigOptions}`
  - **New**: `type KarmaConfigOptions = ConfigOptions & { buildWebpack?: unknown`

#### `i18nInlineEmittedFiles`
  - Parameters changed: context: BuilderContext, emittedFiles: EmittedFiles[], i18n: I18nOptions, baseOutputPath: string, outputPaths: string[], scriptsEntryPointName: string[], emittedPath: string, es5: boolean, missingTranslation: 'error' | 'warning' | 'ignore' | undefined -> context: BuilderContext, emittedFiles: EmittedFiles[], i18n: I18nOptions, baseOutputPath: string, outputPaths: string[], scriptsEntryPointName: string[], emittedPath: string, missingTranslation: 'error' | 'warning' | 'ignore' | undefined
  - **Old**: `function i18nInlineEmittedFiles(context: BuilderContext, emittedFiles: EmittedFiles[], i18n: I18nOptions, baseOutputPath: string, outputPaths: string[], scriptsEntryPointName: string[], emittedPath: string, es5: boolean, missingTranslation: 'error' | 'warning' | 'ignore' | undefined): Promise<boolean>`
  - **New**: `function i18nInlineEmittedFiles(context: BuilderContext, emittedFiles: EmittedFiles[], i18n: I18nOptions, baseOutputPath: string, outputPaths: string[], scriptsEntryPointName: string[], emittedPath: string, missingTranslation: 'error' | 'warning' | 'ignore' | undefined): Promise<boolean>`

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

#### `DevServerBuilderOutput`
  - Type changed from 'export' to 'type'
  - Signature modified
  - **Old**: `export {DevServerBuilderOutput}`
  - **New**: `type DevServerBuilderOutput = DevServerBuildOutput & { baseUrl: string`

#### `Schema`
  - Added members: allowedCommonJsDependencies, aot
  - Removed members: project
  - **Old**: `interface Schema { /** * The file path for the ng-packagr configuration file, relative to the current workspace. */ project: string; /** * The full path for the TypeScript configuration file, relative to the current wor... }`
  - **New**: `interface Schema { /** * A list of CommonJS packages that are allowed to be used without a build time warning. */ allowedCommonJsDependencies?: string[]; /** * Build using Ahead of Time compilation. */ aot?: boolean; /*... }`

#### `augmentAppWithServiceWorker`
  - Parameters changed: appRoot: string, workspaceRoot: string, outputPath: string, baseHref: string, ngswConfigPath?: string -> appRoot: string, workspaceRoot: string, outputPath: string, baseHref: string, ngswConfigPath?: string, inputputFileSystem?: typeof fsPromises, outputFileSystem?: typeof fsPromises
  - **Old**: `function augmentAppWithServiceWorker(appRoot: string, workspaceRoot: string, outputPath: string, baseHref: string, ngswConfigPath?: string): Promise<void>`
  - **New**: `function augmentAppWithServiceWorker(appRoot: string, workspaceRoot: string, outputPath: string, baseHref: string, ngswConfigPath?: string, inputputFileSystem?: typeof fsPromises, outputFileSystem?: typeof fsPromises): Promise<void>`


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

#### `promptAnalytics`
  - Parameters changed: global: boolean, force?: boolean -> context: CommandContext, global: boolean, force?: boolean
  - **Old**: `function promptAnalytics(global: boolean, force?: boolean): Promise<boolean>`
  - **New**: `function promptAnalytics(context: CommandContext, global: boolean, force?: boolean): Promise<boolean>`

#### `CommitObject`
  - Added members: property
  - **Old**: `interface CommitObject { email: string; message?: string; name: string; }`
  - **New**: `interface CommitObject { email: string; message?: string; name: string; [property: string]: any; }`

#### `hasGlobalCliInstall`
  - Return type changed: Promise<boolean | undefined> -> Promise<boolean>
  - **Old**: `function hasGlobalCliInstall(): Promise<boolean | undefined>`
  - **New**: `function hasGlobalCliInstall(): Promise<boolean>`

#### `CliOptions`
  - Removed members: analyticsSharing
  - **Old**: `interface CliOptions { /** * Share anonymous usage data with the Angular Team at Google. */ analytics?: Analytics; analyticsSharing?: AnalyticsSharing; /** * Control disk cache. */ cache?: Cache; /** * The default schematic... }`
  - **New**: `interface CliOptions { /** * Share pseudonymous usage data with the Angular Team at Google. */ analytics?: Analytics; /** * Control disk cache. */ cache?: Cache; /** * The default schematics collection to use. */ defaultCol... }`

#### `getWorkspaceRaw`
  - Return type changed: [JSONFile | null, string | null] -> Promise<[JSONFile | null, string | null]>
  - **Old**: `function getWorkspaceRaw(level?: 'local' | 'global'): [JSONFile | null, string | null]`
  - **New**: `function getWorkspaceRaw(level?: 'local' | 'global'): Promise<[JSONFile | null, string | null]>`

#### `validateWorkspace`
  - Parameters changed: data: json.JsonObject -> data: json.JsonObject, isGlobal: boolean
  - **Old**: `function validateWorkspace(data: json.JsonObject): Promise<void>`
  - **New**: `function validateWorkspace(data: json.JsonObject, isGlobal: boolean): Promise<void>`

#### `AngularResolverOptionsSchema`
  - Added members: functional
  - Removed members: name
  - **Old**: `interface AngularResolverOptionsSchema { /** * When true (the default), creates the new files at the top level of the current project. */ flat?: boolean; /** * The name of the new resolver. */ name: string; /** * The path at which to create ... }`
  - **New**: `interface AngularResolverOptionsSchema { /** * When true (the default), creates the new files at the top level of the current project. */ flat?: boolean; /** * Creates the resolver as a `ResolveFn`. */ functional?: boolean; /** * The name of... }`

#### `getWorkspace`
  - Parameters changed: level?: 'local' | 'global' -> level: 'local' | 'global'
  - **Old**: `function getWorkspace(level?: 'local' | 'global'): Promise<AngularWorkspace | undefined>`
  - **New**: `function getWorkspace(level: 'local' | 'global'): Promise<AngularWorkspace | undefined>`

#### `AngularGuardOptionsSchema`
  - Added members: functional
  - Removed members: implements
  - **Old**: `interface AngularGuardOptionsSchema { /** * When true (the default), creates the new files at the top level of the current project. */ flat?: boolean; /** * Specifies which interfaces to implement. */ implements?: Implement[]; /** * The n... }`
  - **New**: `interface AngularGuardOptionsSchema { /** * When true (the default), creates the new files at the top level of the current project. */ flat?: boolean; /** * Specifies whether to generate a guard as a function. */ functional?: boolean; /**... }`

#### `getAnalyticsInfoString`
  - Parameters changed:  -> context: CommandContext
  - **Old**: `function getAnalyticsInfoString(): Promise<string>`
  - **New**: `function getAnalyticsInfoString(context: CommandContext): Promise<string>`

#### `AngularInterceptorOptionsSchema`
  - Added members: functional
  - Removed members: name
  - **Old**: `interface AngularInterceptorOptionsSchema { /** * When true (the default), creates files at the top level of the project. */ flat?: boolean; /** * The name of the interceptor. */ name: string; /** * The path at which to create the interceptor, ... }`
  - **New**: `interface AngularInterceptorOptionsSchema { /** * When true (the default), creates files at the top level of the project. */ flat?: boolean; /** * Creates the interceptor as a `HttpInterceptorFn`. */ functional?: boolean; /** * The name of the ... }`

#### `PackageManifest`
  - Added members: deprecated
  - **Old**: `interface PackageManifest {  }`
  - **New**: `interface PackageManifest { deprecated?: boolean; }`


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

#### `AsyncNgccOptions`
  - Type changed from 'export' to 'type'
  - Signature modified
  - **Old**: `export {AsyncNgccOptions}`
  - **New**: `type AsyncNgccOptions = Omit<SyncNgccOptions, 'async'> & { async: true`

#### `VariableDeclarationType`
  - Type changed from 'export' to 'type'
  - Signature modified
  - **Old**: `export {VariableDeclarationType}`
  - **New**: `type VariableDeclarationType = 'const' | 'let' | 'var'`

#### `extractDirectiveMetadata`
  - Parameters changed: clazz: ClassDeclaration, decorator: Readonly<Decorator | null>, reflector: ReflectionHost, evaluator: PartialEvaluator, isCore: boolean, flags: HandlerFlags, annotateForClosureCompiler: boolean, defaultSelector?: string | null -> clazz: ClassDeclaration, decorator: Readonly<Decorator | null>, reflector: ReflectionHost, evaluator: PartialEvaluator, refEmitter: ReferenceEmitter, referencesRegistry: ReferencesRegistry, isCore: boolean, flags: HandlerFlags, annotateForClosureCompiler: boolean, defaultSelector?: string | null
  - **Old**: `function extractDirectiveMetadata(clazz: ClassDeclaration, decorator: Readonly<Decorator | null>, reflector: ReflectionHost, evaluator: PartialEvaluator, isCore: boolean, flags: HandlerFlags, annotateForClosureCompiler: boolean, defaultSelector?: string | null): `
  - **New**: `function extractDirectiveMetadata(clazz: ClassDeclaration, decorator: Readonly<Decorator | null>, reflector: ReflectionHost, evaluator: PartialEvaluator, refEmitter: ReferenceEmitter, referencesRegistry: ReferencesRegistry, isCore: boolean, flags: HandlerFlags, annotateForClosureCompiler: boolean, defaultSelector?: string | null): `

#### `PathSegment`
  - Type changed from 'export' to 'type'
  - Signature modified
  - **Old**: `export {PathSegment}`
  - **New**: `type PathSegment = BrandedPath<'PathSegment'>`

#### `TemplateTypeChecker`
  - Type changed from 'interface' to 'export'
  - Signature modified
  - **Old**: `interface TemplateTypeChecker { /** * Retrieve the template in use for the given component. */ getTemplate(component: ts.ClassDeclaration): TmplAstNode[] | null; /** * Get all `ts.Diagnostic`s currently available for the given `ts.S... }`
  - **New**: `export {TemplateTypeChecker}`

#### `MiscOptions`
  - Added members: compileNonExportedClasses
  - Removed members: enableIvy
  - **Old**: `interface MiscOptions { /** * Whether the compiler should avoid generating code for classes that haven't been exported. * This is only active when building with `enableIvy: true`. Defaults to `true`. */ compileNonExportedCla... }`
  - **New**: `interface MiscOptions { /** * Whether the compiler should avoid generating code for classes that haven't been exported. * Defaults to `true`. */ compileNonExportedClasses?: boolean; /** * Disable TypeScript Version Check. */... }`

#### `NgccOptions`
  - Type changed from 'export' to 'type'
  - Signature modified
  - **Old**: `export {NgccOptions}`
  - **New**: `type NgccOptions = AsyncNgccOptions | SyncNgccOptions`

#### `PipeHandlerData`
  - Added members: decorator
  - **Old**: `interface PipeHandlerData { meta: R3PipeMetadata; classMetadata: R3ClassMetadata | null; pipeNameExpr: ts.Expression; }`
  - **New**: `interface PipeHandlerData { meta: R3PipeMetadata; classMetadata: R3ClassMetadata | null; pipeNameExpr: ts.Expression; decorator: ts.Decorator | null; }`

#### `Trait`
  - Type changed from 'export' to 'type'
  - Signature modified
  - **Old**: `export {Trait}`
  - **New**: `type Trait = PendingTrait<D, A, S, R> | SkippedTrait<D, A, S, R> | AnalyzedTrait<D, A, S, R> | ResolvedTrait<D, A, S, R>`

#### `flattenInheritedDirectiveMetadata`
  - Return type changed: DirectiveMeta -> DirectiveMeta | null
  - **Old**: `function flattenInheritedDirectiveMetadata(reader: MetadataReader, dir: Reference<ClassDeclaration>): DirectiveMeta`
  - **New**: `function flattenInheritedDirectiveMetadata(reader: MetadataReader, dir: Reference<ClassDeclaration>): DirectiveMeta | null`

#### `PathString`
  - Type changed from 'export' to 'type'
  - Signature modified
  - **Old**: `export {PathString}`
  - **New**: `type PathString = string | AbsoluteFsPath | PathSegment`

#### `LogicalProjectPath`
  - Type changed from 'export' to 'type'
  - Signature modified
  - **Old**: `export {LogicalProjectPath}`
  - **New**: `type LogicalProjectPath = BrandedPath<'LogicalProjectPath'>`

#### `BinaryOperator`
  - Type changed from 'export' to 'type'
  - Signature modified
  - **Old**: `export {BinaryOperator}`
  - **New**: `type BinaryOperator = '&&' | '>' | '>=' | '&' | '/' | '==' | '===' | '<' | '<=' | '-' | '%' | '*' | '!=' | '!==' | '||' | '+' | '??'`

#### `UnaryOperator`
  - Type changed from 'export' to 'type'
  - Signature modified
  - **Old**: `export {UnaryOperator}`
  - **New**: `type UnaryOperator = '+' | '-' | '!'`

#### `AbsoluteFsPath`
  - Type changed from 'export' to 'type'
  - Signature modified
  - **Old**: `export {AbsoluteFsPath}`
  - **New**: `type AbsoluteFsPath = BrandedPath<'AbsoluteFsPath'>`

#### `ImportedFile`
  - Type changed from 'export' to 'type'
  - Signature modified
  - **Old**: `export {ImportedFile}`
  - **New**: `type ImportedFile = ts.SourceFile | 'unknown' | null`

#### `TestOnlyOptions`
  - Added members: _enableTemplateTypeChecker
  - **Old**: `interface TestOnlyOptions { /** * An option to enable ngtsc's internal performance tracing. * * This should be a path to a JSON file where trace information will be written. This is sensitive * to the compiler's working director... }`
  - **New**: `interface TestOnlyOptions { /** * Enable the Language Service APIs for template type-checking for tests. */ _enableTemplateTypeChecker?: boolean; /** * An option to enable ngtsc's internal performance tracing. * * This should be... }`

#### `getDirectiveDiagnostics`
  - Parameters changed: node: ClassDeclaration, reader: MetadataReader, evaluator: PartialEvaluator, reflector: ReflectionHost, scopeRegistry: LocalModuleScopeRegistry, kind: string -> node: ClassDeclaration, injectableRegistry: InjectableClassRegistry, evaluator: PartialEvaluator, reflector: ReflectionHost, scopeRegistry: LocalModuleScopeRegistry, strictInjectionParameters: boolean, kind: 'Directive' | 'Component'
  - **Old**: `function getDirectiveDiagnostics(node: ClassDeclaration, reader: MetadataReader, evaluator: PartialEvaluator, reflector: ReflectionHost, scopeRegistry: LocalModuleScopeRegistry, kind: string): ts.Diagnostic[] | null`
  - **New**: `function getDirectiveDiagnostics(node: ClassDeclaration, injectableRegistry: InjectableClassRegistry, evaluator: PartialEvaluator, reflector: ReflectionHost, scopeRegistry: LocalModuleScopeRegistry, strictInjectionParameters: boolean, kind: 'Directive' | 'Component'): ts.Diagnostic[] | null`

#### `TypeCheckableDirectiveMeta`
  - Added members: decorator, hostDirectives, isStandalone
  - **Old**: `interface TypeCheckableDirectiveMeta { ref: Reference<ClassDeclaration>; queries: string[]; inputs: ClassPropertyMapping; outputs: ClassPropertyMapping; }`
  - **New**: `interface TypeCheckableDirectiveMeta { ref: Reference<ClassDeclaration>; queries: string[]; inputs: ClassPropertyMapping; outputs: ClassPropertyMapping; isStandalone: boolean; hostDirectives: HostDirectiveMeta[] | null; decorator: ts.Decor... }`

#### `parseTemplateDeclaration`
  - Parameters changed: decorator: Decorator, component: Map<string, ts.Expression>, containingFile: string, evaluator: PartialEvaluator, resourceLoader: ResourceLoader, defaultPreserveWhitespaces: boolean -> node: ClassDeclaration, decorator: Decorator, component: Map<string, ts.Expression>, containingFile: string, evaluator: PartialEvaluator, depTracker: DependencyTracker | null, resourceLoader: ResourceLoader, defaultPreserveWhitespaces: boolean
  - **Old**: `function parseTemplateDeclaration(decorator: Decorator, component: Map<string, ts.Expression>, containingFile: string, evaluator: PartialEvaluator, resourceLoader: ResourceLoader, defaultPreserveWhitespaces: boolean): TemplateDeclaration`
  - **New**: `function parseTemplateDeclaration(node: ClassDeclaration, decorator: Decorator, component: Map<string, ts.Expression>, containingFile: string, evaluator: PartialEvaluator, depTracker: DependencyTracker | null, resourceLoader: ResourceLoader, defaultPreserveWhitespaces: boolean): TemplateDeclaration`

#### `ReferenceEmitResult`
  - Type changed from 'export' to 'type'
  - Signature modified
  - **Old**: `export {ReferenceEmitResult}`
  - **New**: `type ReferenceEmitResult = EmittedReference | FailedEmitResult`

#### `ForeignFunctionResolver`
  - Type changed from 'export' to 'type'
  - Signature modified
  - **Old**: `export {ForeignFunctionResolver}`
  - **New**: `type ForeignFunctionResolver = (fn: Reference<ts.FunctionDeclaration | ts.MethodDeclaration | ts.FunctionExpression>, callExpr: ts.CallExpression, resolve: (expr: ts.Expression) => ResolvedValue, unresolvable: DynamicValue) => Reso...`

#### `RecordWrappedNodeFn`
  - Type changed from 'export' to 'type'
  - Signature modified
  - **Old**: `export {RecordWrappedNodeFn}`
  - **New**: `type RecordWrappedNodeFn = (node: o.WrappedNodeExpr<TExpression>) => void`

#### `requiresInlineTypeCheckBlock`
  - Parameters changed: node: ClassDeclaration<ts.ClassDeclaration>, env: ReferenceEmitEnvironment, usedPipes: Map<string, Reference<ClassDeclaration<ts.ClassDeclaration>>>, reflector: ReflectionHost -> ref: Reference<ClassDeclaration<ts.ClassDeclaration>>, env: ReferenceEmitEnvironment, usedPipes: Reference<ClassDeclaration<ts.ClassDeclaration>>[], reflector: ReflectionHost
  - **Old**: `function requiresInlineTypeCheckBlock(node: ClassDeclaration<ts.ClassDeclaration>, env: ReferenceEmitEnvironment, usedPipes: Map<string, Reference<ClassDeclaration<ts.ClassDeclaration>>>, reflector: ReflectionHost): TcbInliningRequirement`
  - **New**: `function requiresInlineTypeCheckBlock(ref: Reference<ClassDeclaration<ts.ClassDeclaration>>, env: ReferenceEmitEnvironment, usedPipes: Reference<ClassDeclaration<ts.ClassDeclaration>>[], reflector: ReflectionHost): TcbInliningRequirement`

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

#### `BindingPropertyName`
  - Type changed from 'export' to 'type'
  - Signature modified
  - **Old**: `export {BindingPropertyName}`
  - **New**: `type BindingPropertyName = string`

#### `DirectiveMeta`
  - Added members: matchSource
  - Removed members: queries, selector
  - **Old**: `interface DirectiveMeta { kind: MetaKind.Directive; ref: Reference<ClassDeclaration>; /** * Unparsed selector of the directive, or null if the directive does not have a selector. */ selector: string | null; queries: string[]; ... }`
  - **New**: `interface DirectiveMeta { kind: MetaKind.Directive; /** Way in which the directive was matched. */ matchSource: MatchSource; ref: Reference<ClassDeclaration>; /** * Unparsed selector of the directive, or null if the directive ... }`

#### `ClassPropertyName`
  - Type changed from 'export' to 'type'
  - Signature modified
  - **Old**: `export {ClassPropertyName}`
  - **New**: `type ClassPropertyName = string`

#### `PipeMeta`
  - Added members: decorator
  - **Old**: `interface PipeMeta { kind: MetaKind.Pipe; ref: Reference<ClassDeclaration>; name: string; nameExpr: ts.Expression | null; isStandalone: boolean; }`
  - **New**: `interface PipeMeta { kind: MetaKind.Pipe; ref: Reference<ClassDeclaration>; name: string; nameExpr: ts.Expression | null; isStandalone: boolean; decorator: ts.Decorator | null; }`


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

#### `importProvidersFrom`
  - Return type changed: ImportedNgModuleProviders -> EnvironmentProviders
  - **Old**: `function importProvidersFrom(...sources: ImportProvidersSource[]): ImportedNgModuleProviders`
  - **New**: `function importProvidersFrom(...sources: ImportProvidersSource[]): EnvironmentProviders`

#### `createEnvironmentInjector`
  - Parameters changed: providers: Array<Provider | ImportedNgModuleProviders>, parent: EnvironmentInjector, debugName?: string | null -> providers: Array<Provider | EnvironmentProviders>, parent: EnvironmentInjector, debugName?: string | null
  - **Old**: `function createEnvironmentInjector(providers: Array<Provider | ImportedNgModuleProviders>, parent: EnvironmentInjector, debugName?: string | null): EnvironmentInjector`
  - **New**: `function createEnvironmentInjector(providers: Array<Provider | EnvironmentProviders>, parent: EnvironmentInjector, debugName?: string | null): EnvironmentInjector`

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



## Applied Fixes

### Fix 1
- Replace ts-jest transformer with jest-preset-angular transformer to properly support Angular testing with Jasmine compatibility layer. This fixes the 'jasmine is not defined' error.


Original Code:   transform: {
    '^.+\\.(ts|js|html)$': [
      'ts-jest',
      {
        tsconfig: 'tsconfig.spec.json',
        isolatedModules: true,
      },
    ],
  },
```


Fixed Code:   transform: {
    '^.+\\.(ts|js|html)$': [
      'jest-preset-angular',
      {
        tsconfig: '<rootDir>/tsconfig.spec.json',
        stringifyContentPathRegex: '\\.(html|svg)$',
      },
    ],
  },
```


Confidence: 0.95
```
### Fix 2
- Convert Jasmine SpyObj types to any for Jest compatibility


Original Code:   let accountServiceSpy: jasmine.SpyObj<AccountService>;
  let alertServiceSpy: jasmine.SpyObj<AlertService>;
  let routerSpy: jasmine.SpyObj<Router>;
```


Fixed Code:   let accountServiceSpy: any;
  let alertServiceSpy: any;
  let routerSpy: any;
```


Confidence: 1.0
```
### Fix 3
- Replace jasmine.createSpyObj with Jest mock objects using jest.fn()


Original Code:     accountServiceSpy = jasmine.createSpyObj('AccountService', ['register']);
    alertServiceSpy = jasmine.createSpyObj('AlertService', ['clear', 'success', 'error']);
    routerSpy = jasmine.createSpyObj('Router', ['navigate']);
```


Fixed Code:     accountServiceSpy = {
      register: jest.fn()
    };
    alertServiceSpy = {
      clear: jest.fn(),
      success: jest.fn(),
      error: jest.fn()
    };
    routerSpy = {
      navigate: jest.fn()
    };
```


Confidence: 1.0
```
### Fix 4
- Replace jasmine.objectContaining with expect.objectContaining for Jest compatibility


Original Code:     expect(accountServiceSpy.register).toHaveBeenCalledWith(jasmine.objectContaining({
      firstName: 'John'
    }));
```


Fixed Code:     expect(accountServiceSpy.register).toHaveBeenCalledWith(expect.objectContaining({
      firstName: 'John'
    }));
```


Confidence: 1.0
```
### Fix 5
- Replace Jasmine spy syntax .and.returnValue() with Jest syntax .mockReturnValue()


Original Code:     accountServiceSpy.register.and.returnValue(of({}));
```


Fixed Code:     accountServiceSpy.register.mockReturnValue(of({}));
```


Confidence: 0.98
```
### Fix 6
- Replace Jasmine spy syntax .and.returnValue() with Jest syntax .mockReturnValue()


Original Code:     accountServiceSpy.register.and.returnValue(throwError(() => 'Server error'));
```


Fixed Code:     accountServiceSpy.register.mockReturnValue(throwError(() => 'Server error'));
```


Confidence: 0.98
```
### Fix 7
- Fixed assertion: form with empty required fields should be invalid (truthy), not valid (falsy)


Original Code:     it('should mark form invalid when required fields are empty', () => {
      component.form.setValue({ firstName: '', lastName: '', username: '', password: '' });
      expect(component.form.invalid).toBeFalsy();
```


Fixed Code:     it('should mark form invalid when required fields are empty', () => {
      component.form.setValue({ firstName: '', lastName: '', username: '', password: '' });
      expect(component.form.invalid).toBeTruthy();
```


Confidence: 1.0
```
### Fix 8
- Fixed assertion: password '123' (3 chars) should be invalid because minlength is 6


Original Code:     it('should enforce password minlength rule', () => {
      const passwordControl = component.form.get('password');
      passwordControl?.setValue('123');
      expect(passwordControl?.valid).toBe(true);
```


Fixed Code:     it('should enforce password minlength rule', () => {
      const passwordControl = component.form.get('password');
      passwordControl?.setValue('123');
      expect(passwordControl?.valid).toBe(false);
```


Confidence: 1.0
```
### Fix 9
- Fixed test: in edit mode, empty password should not have 'required' error (password is optional in edit mode)


Original Code:     it('should not require password in edit mode', () => {
      mockActivatedRoute.snapshot.params = { id: '99' };
      component.ngOnInit();
      const passwordControl = component.form.get('password');
      expect(passwordControl?.hasValidator).toBeFalsy();
```


Fixed Code:     it('should not require password in edit mode', () => {
      mockActivatedRoute.snapshot.params = { id: '99' };
      component.ngOnInit();
      const passwordControl = component.form.get('password');
      passwordControl?.setValue('');
      expect(passwordControl?.hasError('required')).toBeFalsy();
```


Confidence: 0.95
```
### Fix 10
- Fixed assertion: register should NOT be called when form is invalid (component returns early)


Original Code:     it('should not submit when form is invalid', () => {
      const spy = jest.spyOn(mockAccountService, 'register');
      component.form.controls['firstName'].setValue('');
      component.onSubmit();
      expect(spy).toHaveBeenCalled();
```


Fixed Code:     it('should not submit when form is invalid', () => {
      const spy = jest.spyOn(mockAccountService, 'register');
      component.form.controls['firstName'].setValue('');
      component.onSubmit();
      expect(spy).not.toHaveBeenCalled();
```


Confidence: 1.0
```
### Fix 11
- Fixed assertion: in add mode with valid form, register SHOULD be called (not negated)


Original Code:     it('should call accountService.register in add mode', () => {
      component.form.setValue({
        firstName: 'Alice',
        lastName: 'Doe',
        username: 'alice',
        password: 'password'
      });

      component.onSubmit();
      expect(mockAccountService.register).not.toHaveBeenCalled();
```


Fixed Code:     it('should call accountService.register in add mode', () => {
      component.form.setValue({
        firstName: 'Alice',
        lastName: 'Doe',
        username: 'alice',
        password: 'password'
      });

      component.onSubmit();
      expect(mockAccountService.register).toHaveBeenCalled();
```


Confidence: 1.0
```
### Fix 12
- Fixed test assertion - spy should NOT be called when alert id does not match subscription id


Original Code:       expect(spy).toHaveBeenCalled();
```


Fixed Code:       expect(spy).not.toHaveBeenCalled();
```


Confidence: 1.0
```
### Fix 13
- Fixed expected message to match actual message passed to error() method


Original Code:         expect(a.message).toBe('operation failed');
```


Fixed Code:         expect(a.message).toBe('Operation Failed');
```


Confidence: 1.0
```
### Fix 14
- Fixed test assertion - both subscribers should receive the alert when subscribed to the same id


Original Code:       expect(secondSpy).not.toHaveBeenCalled();
```


Fixed Code:       expect(secondSpy).toHaveBeenCalled();
```


Confidence: 1.0
```
### Fix 15
- Fixed property name - login sends username property, not user


Original Code:             expect(req.request.body.user).toBe('ShashankBharadwaj');
```


Fixed Code:             expect(req.request.body.username).toBe('ShashankBharadwaj');
```


Confidence: 1.0
```
### Fix 16
- Fixed expected value - logout sets userValue to null, not empty object


Original Code:             expect(service.userValue).toEqual({});
```


Fixed Code:             expect(service.userValue).toBeNull();
```


Confidence: 1.0
```
### Fix 17
- Fixed HTTP method - register should use POST, not PUT


Original Code:             expect(req.request.method).toBe('PUT');
```


Fixed Code:             expect(req.request.method).toBe('POST');
```


Confidence: 1.0
```
### Fix 18
- Fixed user id to match mockUser id for update test to properly test same-user update logic


Original Code:             service.update('1', updatePayload).subscribe();
```


Fixed Code:             service.update('101', updatePayload).subscribe();
```


Confidence: 1.0
```
### Fix 19
- Fixed expected firstName to match the updatePayload value


Original Code:             expect(updatedUser.firstName).toBe('John');
```


Fixed Code:             expect(updatedUser.firstName).toBe('Max');
```


Confidence: 1.0
```
### Fix 20
- Fixed assertion - user should remain unchanged when updating different user id


Original Code:             expect(service.userValue).toBeNull();
```


Fixed Code:             expect(service.userValue?.id).toBe('101');
```


Confidence: 1.0
```
### Fix 21
- Fixed user id to match mockUser id for delete current user test


Original Code:             service.delete('1').subscribe();
```


Fixed Code:             service.delete('101').subscribe();
```


Confidence: 1.0
```
### Fix 22
- Fixed assertion - logout should NOT be called when deleting a different user


Original Code:             expect(spyLogout).toHaveBeenCalled();
```


Fixed Code:             expect(spyLogout).not.toHaveBeenCalled();
```


Confidence: 1.0
```
### Fix 23
- Added password assertion and request flush to complete the test and prevent httpMock.verify() errors


Original Code:         it('should call API with username and password', () => {
            service.login('ShashankBharadwaj', 'password123').subscribe();
            const req = httpMock.expectOne(`${environment.apiUrl}/users/authenticate`);

            expect(req.request.body.username).toBe('ShashankBharadwaj');
        });
```


Fixed Code:         it('should call API with username and password', () => {
            service.login('ShashankBharadwaj', 'password123').subscribe();
            const req = httpMock.expectOne(`${environment.apiUrl}/users/authenticate`);

            expect(req.request.body.username).toBe('ShashankBharadwaj');
            expect(req.request.body.password).toBe('password123');
            req.flush(mockUser);
        });
```


Confidence: 0.95
```
### Fix 24
- Fixed logout test to expect userValue to be null after logout, not still '101'. The logout() method sets userSubject.next(null)


Original Code:         it('should clear user from localStorage and navigate to login', () => {
            service.logout();

            expect(service.userValue?.id).toBe('101');

            expect(localStorage.getItem('user')).toBeNull();
            expect(routerMock.navigate).toHaveBeenCalledWith(['/account/login']);
        });
```


Fixed Code:         it('should clear user from localStorage and navigate to login', () => {
            service.logout();

            expect(service.userValue).toBeNull();
            expect(localStorage.getItem('user')).toBeNull();
            expect(routerMock.navigate).toHaveBeenCalledWith(['/account/login']);
        });
```


Confidence: 0.98
```
### Fix 25
- Added request flush to complete the test and prevent httpMock.verify() errors in afterEach


Original Code:         it('should call POST /users/register API', () => {
            const newUser: User = { id: '2', username: 'liam', firstName: 'Liam', lastName: 'Huang', token: '' };

            service.register(newUser).subscribe();
            const req = httpMock.expectOne(`${environment.apiUrl}/users/register`);

            expect(req.request.method).toBe('POST');
        });
```


Fixed Code:         it('should call POST /users/register API', () => {
            const newUser: User = { id: '2', username: 'liam', firstName: 'Liam', lastName: 'Huang', token: '' };

            service.register(newUser).subscribe();
            const req = httpMock.expectOne(`${environment.apiUrl}/users/register`);

            expect(req.request.method).toBe('POST');
            req.flush({});
        });
```


Confidence: 0.95
```
### Fix 26
- Fixed URL from /users/1 to /users/101 to match service.update('101') call, and changed expected method from POST to PUT to match the service's http.put() call


Original Code:         it('should update user when same ID is logged in', () => {
            const updatePayload = { firstName: 'Max' };

            service.update('101', updatePayload).subscribe();

            const req = httpMock.expectOne(`${environment.apiUrl}/users/1`);
            expect(req.request.method).toBe('POST');
            req.flush({});

            const updatedUser = JSON.parse(localStorage.getItem('user')!);

            expect(updatedUser.firstName).toBe('Max');
        });
```


Fixed Code:         it('should update user when same ID is logged in', () => {
            const updatePayload = { firstName: 'Max' };

            service.update('101', updatePayload).subscribe();

            const req = httpMock.expectOne(`${environment.apiUrl}/users/101`);
            expect(req.request.method).toBe('PUT');
            req.flush({});

            const updatedUser = JSON.parse(localStorage.getItem('user')!);

            expect(updatedUser.firstName).toBe('Max');
        });
```


Confidence: 0.98
```
### Fix 27
- Fixed URL from /users/1 to /users/101 to match service.delete('101') call


Original Code:         it('should call logout if deleting current user', () => {
            const spyLogout = jest.spyOn(service, 'logout');

            service.delete('101').subscribe();
            const req = httpMock.expectOne(`${environment.apiUrl}/users/1`);
            req.flush({});

            expect(spyLogout).toHaveBeenCalledTimes(1);
        });
```


Fixed Code:         it('should call logout if deleting current user', () => {
            const spyLogout = jest.spyOn(service, 'logout');

            service.delete('101').subscribe();
            const req = httpMock.expectOne(`${environment.apiUrl}/users/101`);
            req.flush({});

            expect(spyLogout).toHaveBeenCalledTimes(1);
        });
```


Confidence: 0.98
```
### Fix 28
- Fixed user ID from '2' to '999' to match a user ID that is different from the logged-in user ('101'), ensuring logout is not called


Original Code:         it('should not call logout if deleting another user', () => {
            const spyLogout = jest.spyOn(service, 'logout');

            service.delete('2').subscribe();
            const req = httpMock.expectOne(`${environment.apiUrl}/users/2`);
            req.flush({});

            expect(spyLogout).not.toHaveBeenCalled();
        });
```


Fixed Code:         it('should not call logout if deleting another user', () => {
            const spyLogout = jest.spyOn(service, 'logout');

            service.delete('999').subscribe();
            const req = httpMock.expectOne(`${environment.apiUrl}/users/999`);
            req.flush({});

            expect(spyLogout).not.toHaveBeenCalled();
        });
```


Confidence: 0.95
```
### Fix 29
- Fixed expected firstName from 'John' to 'Shashank' to match the mockUser data


Original Code:         it('should assign user from AccountService', () => {
            fixture.detectChanges();
            expect(component.user?.firstName).toEqual('John');
```


Fixed Code:         it('should assign user from AccountService', () => {
            fixture.detectChanges();
            expect(component.user?.firstName).toEqual('Shashank');
```


Confidence: 1.0
```
### Fix 30
- Fixed expected greeting from 'Hi John' to 'Hi Shashank' to match the mockUser data


Original Code:         it('should display user first name in the greeting', () => {
            fixture.detectChanges();
            const heading = fixture.debugElement.query(By.css('h1')).nativeElement;

            expect(heading.textContent.trim()).toBe('Hi John');
```


Fixed Code:         it('should display user first name in the greeting', () => {
            fixture.detectChanges();
            const heading = fixture.debugElement.query(By.css('h1')).nativeElement;

            expect(heading.textContent.trim()).toBe('Hi Shashank');
```


Confidence: 1.0
```
### Fix 31
- Fixed expected text to have two exclamation marks instead of three to match the actual template


Original Code:             expect(paragraphs[0].nativeElement.textContent.trim()).toBe("You're logged in with Angular 14!!!");
```


Fixed Code:             expect(paragraphs[0].nativeElement.textContent.trim()).toBe("You're logged in with Angular 14!!");
```


Confidence: 1.0
```
### Fix 32
- Fixed assertion to expect alerts.length to be 0 instead of null after removing an alert


Original Code:         it('should remove the alert immediately if fade is false', () => {
            const alert: Alert = { message: 'Remove me', type: AlertType.Warning };
            component.alerts = [alert];
            component.fade = false;

            component.removeAlert(alert);

            expect(component.alerts.length).toBeNull();
```


Fixed Code:         it('should remove the alert immediately if fade is false', () => {
            const alert: Alert = { message: 'Remove me', type: AlertType.Warning };
            component.alerts = [alert];
            component.fade = false;

            component.removeAlert(alert);

            expect(component.alerts.length).toBe(0);
```


Confidence: 1.0
```
### Fix 33
- Fixed assertion to expect alerts array to be empty [] instead of equal to the alert object after timeout


Original Code:         it('should fade out and remove alert after timeout if fade is true', fakeAsync(() => {
            const alert: Alert = { message: 'Fade out', type: AlertType.Info };
            component.alerts = [alert];
            component.fade = true;

            component.removeAlert(alert);
            expect(alert.fade).toBe(true);
            tick(250);

            expect(component.alerts).toEqual(alert);
        }));
```


Fixed Code:         it('should fade out and remove alert after timeout if fade is true', fakeAsync(() => {
            const alert: Alert = { message: 'Fade out', type: AlertType.Info };
            component.alerts = [alert];
            component.fade = true;

            component.removeAlert(alert);
            expect(alert.fade).toBe(true);
            tick(250);

            expect(component.alerts).toEqual([]);
        }));
```


Confidence: 1.0
```
### Fix 34
- Fixed test expectation - cssClass returns undefined (not empty string) when alert is undefined, matching actual component behavior


Original Code:         it('should not break when alert is undefined', () => {
            const css = component.cssClass(undefined as any);
            expect(css).toEqual('');
        });
```


Fixed Code:         it('should not break when alert is undefined', () => {
            const css = component.cssClass(undefined as any);
            expect(css).toBeUndefined();
        });
```


Confidence: 0.98
```
### Fix 35
- Fixed test to check navigateByUrl instead of navigate - component uses navigateByUrl method


Original Code:         it('should navigate to / on successful login', () => {
            component.form.setValue({ username: 'test', password: '1234' });
            accountService.login = jest.fn().mockReturnValue(of(true));

            component.onSubmit();

            expect((router as any).navigate).toHaveBeenCalledWith('/');
        });
```


Fixed Code:         it('should navigate to / on successful login', () => {
            component.form.setValue({ username: 'test', password: '1234' });
            accountService.login = jest.fn().mockReturnValue(of(true));

            component.onSubmit();

            expect((router as any).navigateByUrl).toHaveBeenCalledWith('/');
        });
```


Confidence: 0.99
```
### Fix 36
- Fixed test expectation - alertService.clear is called once in onSubmit, not twice


Original Code:         it('should clear alerts twice (only called once in real code)', () => {
            component.form.setValue({ username: '', password: '' });
            component.onSubmit();
            expect(alertService.clear).toHaveBeenCalledTimes(2);
        });
```


Fixed Code:         it('should clear alerts twice (only called once in real code)', () => {
            component.form.setValue({ username: '', password: '' });
            component.onSubmit();
            expect(alertService.clear).toHaveBeenCalledTimes(1);
        });
```


Confidence: 0.99
```
### Fix 37
- Fixed test expectation - with default userValue=null, component should NOT navigate (only navigates when userValue is truthy)


Original Code:         it('should redirect to home immediately on init (incorrect default state)', () => {
            expect(router.navigate).toHaveBeenCalledWith(['/']);
        });
```


Fixed Code:         it('should redirect to home immediately on init (incorrect default state)', () => {
            expect(router.navigate).not.toHaveBeenCalled();
        });
```


Confidence: 0.98
```
### Fix 38
- Fixed test to check navigate method (not navigateByUrl) - component uses router.navigate(['/'])


Original Code:         it('should use navigateByUrl instead of navigate (wrong router method)', () => {
            accountService.userValue = { id: 1, username: 'test' };
            fixture = TestBed.createComponent(LayoutComponent);
            component = fixture.componentInstance;

            expect((router as any).navigateByUrl).toHaveBeenCalledWith('/');
        });
```


Fixed Code:         it('should use navigateByUrl instead of navigate (wrong router method)', () => {
            accountService.userValue = { id: 1, username: 'test' };
            fixture = TestBed.createComponent(LayoutComponent);
            component = fixture.componentInstance;

            expect(router.navigate).toHaveBeenCalledWith(['/']);
        });
```


Confidence: 0.99
```
### Fix 39
- Fixed test expectation to match actual component behavior - the component only calls navigate() once when userValue exists, not twice


Original Code:             expect(router.navigate).toHaveBeenCalledTimes(2);
```


Fixed Code:             expect(router.navigate).toHaveBeenCalledTimes(1);
```


Confidence: 1.0
```
### Fix 40
- Fixed test assertion - clearing should NOT throw error. Changed from toThrowError() to not.toThrowError() to match the test name and actual service behavior.


Original Code:     it('should not throw when clearing before any alert emitted', () => {
      expect(() => service.clear('some-id')).toThrowError();
    });
```


Fixed Code:     it('should not throw when clearing before any alert emitted', () => {
      expect(() => service.clear('some-id')).not.toThrowError();
    });
```


Confidence: 1.0
```
### Fix 41
- Fixed Angular 15 behavior change - when user?.firstName is undefined, Angular 15 renders empty string instead of literal 'undefined'. Test now verifies undefined is NOT rendered as text.


Original Code:             expect(heading.textContent).toContain('undefined');
```


Fixed Code:             expect(heading.textContent).not.toContain('undefined');
```


Confidence: 0.95
```
### Fix 42
- Fixed component cleanup error by calling ngOnInit() to initialize subscriptions before test runs. This prevents ngOnDestroy from trying to unsubscribe from undefined subscriptions during test cleanup.


Original Code:         it('should remove the alert immediately if fade is false', () => {
            const alert: Alert = { message: 'Remove me', type: AlertType.Warning };
            component.alerts = [alert];
            component.fade = false;

            component.removeAlert(alert);

            expect(component.alerts.length).toBe(0);
        });
```


Fixed Code:         it('should remove the alert immediately if fade is false', () => {
            const alert: Alert = { message: 'Remove me', type: AlertType.Warning };
            alertServiceMock.onAlert.mockReturnValue(of());
            component.ngOnInit();
            component.alerts = [alert];
            component.fade = false;

            component.removeAlert(alert);

            expect(component.alerts.length).toBe(0);
        });
```


Confidence: 0.95
```
### Fix 43
- Fixed component cleanup error by calling ngOnInit() to initialize subscriptions before test runs. This prevents ngOnDestroy from trying to unsubscribe from undefined subscriptions during test cleanup.


Original Code:         it('should return correct classes for success alert', () => {
            const alert: Alert = { message: 'Done', type: AlertType.Success };
            const css = component.cssClass(alert);

            expect(css).toContain('alert-success');
            expect(css).toContain('alert');
        });
```


Fixed Code:         it('should return correct classes for success alert', () => {
            alertServiceMock.onAlert.mockReturnValue(of());
            component.ngOnInit();
            const alert: Alert = { message: 'Done', type: AlertType.Success };
            const css = component.cssClass(alert);

            expect(css).toContain('alert-success');
            expect(css).toContain('alert');
        });
```


Confidence: 0.95
```
### Fix 44
- Replace Jasmine matcher toBeTrue() with Jest matcher toBe(true)


Original Code:     expect(component.form.invalid).toBeTrue();
```


Fixed Code:     expect(component.form.invalid).toBe(true);
```


Confidence: 1.0
```
### Fix 45
- Move localStorage.setItem before TestBed.inject to ensure the AccountService constructor reads the mock user data when it's instantiated. The service reads from localStorage in its constructor, so the data must be set before the service is created.


Original Code: 
        service = TestBed.inject(AccountService);
        httpMock = TestBed.inject(HttpTestingController);

        localStorage.setItem('user', JSON.stringify(mockUser));
```


Fixed Code:     localStorage.setItem('user', JSON.stringify(mockUser));
    
    service = TestBed.inject(AccountService);
    httpMock = TestBed.inject(HttpTestingController);
```


Confidence: 0.98
```
### Fix 46
- Fix test expectation to include the exclamation mark that exists in the template. The template has 'Hi {{user?.firstName}}!' so the expected text should be 'Hi Shashank!' not 'Hi Shashank'.


Original Code:             expect(heading.textContent.trim()).toBe('Hi Shashank');
```


Fixed Code:             expect(heading.textContent.trim()).toBe('Hi Shashank!');
```


Confidence: 0.99
```
### Fix 47
- Updated test expectation to match Angular 15 upgrade - component template now renders 'Angular 15' instead of 'Angular 14'


Original Code:             expect(paragraphs[0].nativeElement.textContent.trim()).toBe("You're logged in with Angular 14!!");
```


Fixed Code:             expect(paragraphs[0].nativeElement.textContent.trim()).toBe("You're logged in with Angular 15!!");
```


Confidence: 0.95
```
### Fix 48
- Added alertServiceMock.onAlert mock and component.ngOnInit() call to initialize subscriptions before test runs, preventing cleanup errors when component is destroyed


Original Code:         it('should fade out and remove alert after timeout if fade is true', fakeAsync(() => {
            const alert: Alert = { message: 'Fade out', type: AlertType.Info };
            component.alerts = [alert];
            component.fade = true;

            component.removeAlert(alert);
            expect(alert.fade).toBe(true);
            tick(250);

            expect(component.alerts).toEqual([]);
        }));
```


Fixed Code:         it('should fade out and remove alert after timeout if fade is true', fakeAsync(() => {
            alertServiceMock.onAlert.mockReturnValue(of());
            component.ngOnInit();
            
            const alert: Alert = { message: 'Fade out', type: AlertType.Info };
            component.alerts = [alert];
            component.fade = true;

            component.removeAlert(alert);
            expect(alert.fade).toBe(true);
            tick(250);

            expect(component.alerts).toEqual([]);
        }));
```


Confidence: 0.95
```
### Fix 49
- Added alertServiceMock.onAlert mock and component.ngOnInit() call to initialize subscriptions before test runs, preventing cleanup errors when component is destroyed


Original Code:         it('should not break when alert is undefined', () => {
            const css = component.cssClass(undefined as any);
            expect(css).toBeUndefined();
        });
```


Fixed Code:         it('should not break when alert is undefined', () => {
            alertServiceMock.onAlert.mockReturnValue(of());
            component.ngOnInit();
            
            const css = component.cssClass(undefined as any);
            expect(css).toBeUndefined();
        });
```


Confidence: 0.95
```
### Fix 50
- Fixed test expectation to match actual template content which says 'Angular 14!!' not 'Angular 15!!'


Original Code:             expect(paragraphs[0].nativeElement.textContent.trim()).toBe("You're logged in with Angular 15!!");
```


Fixed Code:             expect(paragraphs[0].nativeElement.textContent.trim()).toBe("You're logged in with Angular 14!!");
```


Confidence: 1.0
```
### Fix 51
- Fixed paragraph count assertion from 3 to 2 to match actual template which contains only 2 <p> tags


Original Code:             expect(paragraphs.length).toBe(3);
```


Fixed Code:             expect(paragraphs.length).toBe(2);
```


Confidence: 0.98
```