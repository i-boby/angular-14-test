# API Surface Diff Report (Version: 15.0.0 -> 16.0.0)
 - **Total Diffs:** 11


________________________________________________________


# API Changes: @angular-devkit/build-angular
## Version: 15.2.11 → 16.2.16

### Summary Statistics
- Total exports (old): 221
- Total exports (new): 272
- Added: 59
- Removed: 8
- Modified: 15
- Unchanged: 198

### ✅ Added Exports
- `AngularCompilation`
- `AotCompilation`
- `ApplicationBuilderInternalOptions`
- `BundleContextResult`
- `HintMode`
- `InitialFileRecord`
- `JestBuilderOptions`
- `JitCompilation`
- `LoadResultCache`
- `NoopCompilation`
- `NormalizedApplicationBuildOptions`
- `NormalizedDevServerOptions`
- `PrerenderClass`
- `PrerenderUnion`
- `RebuildState`
- `RenderOptions`
- `RenderResult`
- `ServerContext`
- `ServiceWorker`
- `SsrClass`
- `SsrUnion`
- `StylesheetLanguage`
- `StylesheetPluginOptions`
- `VirtualModulePluginOptions`
- `WorkerData`
- `addStyleNonce`
- `buildApplication`
- `buildApplicationInternal`
- `calculateEstimatedTransferSizes`
- `convertTypeScriptDiagnostic`
- `createBrowserCodeBundleOptions`
- `createCachedLoad`
- `createCompilerPluginOptions`
- `createExternalPackagesPlugin`
- `createGlobalScriptsBundleOptions`
- `createGlobalStylesBundleOptions`
- `createOutputFileFromText`
- `createRxjsEsmResolutionPlugin`
- `createServerCodeBundleOptions`
- `createSourcemapIgnorelistPlugin`
- `createVirtualModulePlugin`
- `executeBuild`
- `findImports`
- `findTailwindConfigurationFile`
- `findTestFiles`
- `findUrls`
- `generateBuildStatsTable`
- `generateIndexHtml`
- `getFeatureSupport`
- `load`
- ... and 9 more

### ❌ Removed Exports (Breaking Changes)
- `FileEmitter`
- `LessPluginOptions`
- `NormalizedBrowserOptions`
- `SassPluginOptions`
- `createLessPlugin`
- `createSassPlugin`
- `isEsBuildFailure`
- `logExperimentalWarnings`

### ⚠️ Modified Exports (Potential Breaking Changes)

#### `normalizeOptions`
  - Parameters changed: context: BuilderContext, projectName: string, options: BrowserBuilderOptions -> context: BuilderContext, projectName: string, options: ApplicationBuilderInternalOptions
  - **Old**: `function normalizeOptions(context: BuilderContext, projectName: string, options: BrowserBuilderOptions): Promise<`
  - **New**: `function normalizeOptions(context: BuilderContext, projectName: string, options: ApplicationBuilderInternalOptions): Promise<`

#### `copyAssets`
  - Return type changed: Promise<void> -> Promise<
  - **Old**: `function copyAssets(entries: {
    glob: string;
    ignore?: string[];
    input: string;
    output: string;
    flatten?: boolean;
    followSymlinks?: boolean;
}[], basePaths: Iterable<string>, root: string, changed?: Set<string>): Promise<void>`
  - **New**: `function copyAssets(entries: {
    glob: string;
    ignore?: string[];
    input: string;
    output: string;
    flatten?: boolean;
    followSymlinks?: boolean;
}[], basePaths: Iterable<string>, root: string, changed?: Set<string>): Promise<`

#### `bundleComponentStylesheet`
  - Parameters changed: language: string, data: string, filename: string, inline: boolean, options: BundleStylesheetOptions -> language: string, data: string, filename: string, inline: boolean, options: BundleStylesheetOptions, cache?: LoadResultCache
  - **Old**: `function bundleComponentStylesheet(language: string, data: string, filename: string, inline: boolean, options: BundleStylesheetOptions): Promise<`
  - **New**: `function bundleComponentStylesheet(language: string, data: string, filename: string, inline: boolean, options: BundleStylesheetOptions, cache?: LoadResultCache): Promise<`

#### `createCssResourcePlugin`
  - Parameters changed:  -> cache?: LoadResultCache
  - **Old**: `function createCssResourcePlugin(): Plugin`
  - **New**: `function createCssResourcePlugin(cache?: LoadResultCache): Plugin`

#### `setupJitPluginCallbacks`
  - Parameters changed: build: PluginBuild, styleOptions: BundleStylesheetOptions & {
    inlineStyleLanguage: string;
}, stylesheetResourceFiles: OutputFile[] -> build: PluginBuild, styleOptions: BundleStylesheetOptions & {
    inlineStyleLanguage: string;
}, stylesheetResourceFiles: OutputFile[], cache?: LoadResultCache
  - **Old**: `function setupJitPluginCallbacks(build: PluginBuild, styleOptions: BundleStylesheetOptions & {
    inlineStyleLanguage: string;
}, stylesheetResourceFiles: OutputFile[]): void`
  - **New**: `function setupJitPluginCallbacks(build: PluginBuild, styleOptions: BundleStylesheetOptions & {
    inlineStyleLanguage: string;
}, stylesheetResourceFiles: OutputFile[], cache?: LoadResultCache): void`

#### `CompilerPluginOptions`
  - Added members: noopTypeScriptCompilation
  - Removed members: advancedOptimizations, fileReplacements, sourceFileCache, thirdPartySourcemaps
  - **Old**: `interface CompilerPluginOptions { sourcemap: boolean; tsconfig: string; jit?: boolean; advancedOptimizations?: boolean; thirdPartySourcemaps?: boolean; fileReplacements?: Record<string, string>; sourceFileCache?: SourceFileCache; }`
  - **New**: `interface CompilerPluginOptions { sourcemap: boolean; tsconfig: string; jit?: boolean; /** Skip TypeScript compilation setup. This is useful to re-use the TypeScript compilation from another plugin. */ noopTypeScriptCompilation?: bool... }`

#### `getStylesConfig`
  - Return type changed: Configuration -> Promise<Configuration>
  - **Old**: `function getStylesConfig(wco: WebpackConfigOptions): Configuration`
  - **New**: `function getStylesConfig(wco: WebpackConfigOptions): Promise<Configuration>`

#### `serveWebpackBrowser`
  - Parameters changed: options: DevServerBuilderOptions, context: BuilderContext, transforms?: {
    webpackConfiguration?: ExecutionTransformer<webpack.Configuration>;
    logging?: WebpackLoggingCallback;
    indexHtml?: IndexHtmlTransform;
} -> options: NormalizedDevServerOptions, builderName: string, context: BuilderContext, transforms?: {
    webpackConfiguration?: ExecutionTransformer<webpack.Configuration>;
    logging?: WebpackLoggingCallback;
    indexHtml?: IndexHtmlTransform;
}
  - **Old**: `function serveWebpackBrowser(options: DevServerBuilderOptions, context: BuilderContext, transforms?: {
    webpackConfiguration?: ExecutionTransformer<webpack.Configuration>;
    logging?: WebpackLoggingCallback;
    indexHtml?: IndexHtmlTransform;
}): Observable<DevServerBuilderOutput>`
  - **New**: `function serveWebpackBrowser(options: NormalizedDevServerOptions, builderName: string, context: BuilderContext, transforms?: {
    webpackConfiguration?: ExecutionTransformer<webpack.Configuration>;
    logging?: WebpackLoggingCallback;
    indexHtml?: IndexHtmlTransform;
}): Observable<DevServerBuilderOutput>`

#### `buildEsbuildBrowser`
  - Parameters changed: initialOptions: BrowserBuilderOptions, context: BuilderContext -> userOptions: BrowserBuilderOptions, context: BuilderContext, infrastructureSettings?: {
    write?: boolean;
}
  - Return type changed: AsyncIterable<BuilderOutput> -> AsyncIterable<BuilderOutput &
  - **Old**: `function buildEsbuildBrowser(initialOptions: BrowserBuilderOptions, context: BuilderContext): AsyncIterable<BuilderOutput>`
  - **New**: `function buildEsbuildBrowser(userOptions: BrowserBuilderOptions, context: BuilderContext, infrastructureSettings?: {
    write?: boolean;
}): AsyncIterable<BuilderOutput &`

#### `createStylesheetBundleOptions`
  - Parameters changed: options: BundleStylesheetOptions, inlineComponentData?: Record<string, string> -> options: BundleStylesheetOptions, cache?: LoadResultCache, inlineComponentData?: Record<string, string>
  - **Old**: `function createStylesheetBundleOptions(options: BundleStylesheetOptions, inlineComponentData?: Record<string, string>): BuildOptions &`
  - **New**: `function createStylesheetBundleOptions(options: BundleStylesheetOptions, cache?: LoadResultCache, inlineComponentData?: Record<string, string>): BuildOptions &`

#### `augmentAppWithServiceWorkerEsbuild`
  - Parameters changed: workspaceRoot: string, configPath: string, outputPath: string, baseHref: string -> workspaceRoot: string, configPath: string, baseHref: string, outputFiles: OutputFile[], assetFiles: {
    source: string;
    destination: string;
}[]
  - Return type changed: Promise<void> -> Promise<
  - **Old**: `function augmentAppWithServiceWorkerEsbuild(workspaceRoot: string, configPath: string, outputPath: string, baseHref: string): Promise<void>`
  - **New**: `function augmentAppWithServiceWorkerEsbuild(workspaceRoot: string, configPath: string, baseHref: string, outputFiles: OutputFile[], assetFiles: {
    source: string;
    destination: string;
}[]): Promise<`

#### `EmitFileResult`
  - Added members: contents, filename
  - Removed members: content, map
  - **Old**: `interface EmitFileResult { content?: string; map?: string; dependencies: readonly string[]; }`
  - **New**: `interface EmitFileResult { filename: string; contents: string; dependencies?: readonly string[]; }`

#### `augmentAppWithServiceWorkerCore`
  - Parameters changed: config: Config, outputPath: string, baseHref: string, inputputFileSystem?: typeof fsPromises, outputFileSystem?: typeof fsPromises -> config: Config, serviceWorkerFilesystem: Filesystem, baseHref: string
  - Return type changed: Promise<void> -> Promise<
  - **Old**: `function augmentAppWithServiceWorkerCore(config: Config, outputPath: string, baseHref: string, inputputFileSystem?: typeof fsPromises, outputFileSystem?: typeof fsPromises): Promise<void>`
  - **New**: `function augmentAppWithServiceWorkerCore(config: Config, serviceWorkerFilesystem: Filesystem, baseHref: string): Promise<`

#### `DevServerBuilderOptions`
  - Type changed from 'type' to 'export'
  - Signature modified
  - **Old**: `type DevServerBuilderOptions = Schema`
  - **New**: `export {DevServerBuilderOptions}`

#### `IndexHtmlGeneratorProcessOptions`
  - Added members: as, hints, mode, url
  - **Old**: `interface IndexHtmlGeneratorProcessOptions { lang: string | undefined; baseHref: string | undefined; outputPath: string; files: FileInfo[]; }`
  - **New**: `interface IndexHtmlGeneratorProcessOptions { lang: string | undefined; baseHref: string | undefined; outputPath: string; files: FileInfo[]; hints?: { url: string; mode: HintMode; as?: string; }`


# API Changes: @angular/animations
## Version: 15.2.10 → 16.2.12

### Summary Statistics
- Total exports (old): 17
- Total exports (new): 19
- Added: 2
- Removed: 0
- Modified: 0
- Unchanged: 17

### ✅ Added Exports
- `ɵcontainsElement`
- `ɵinvokeQuery`


# API Changes: @angular/cli
## Version: 15.2.11 → 16.2.16

### Summary Statistics
- Total exports (old): 92
- Total exports (new): 93
- Added: 1
- Removed: 0
- Modified: 0
- Unchanged: 92

### ✅ Added Exports
- `askChoices`


# API Changes: @angular/common
## Version: 15.2.10 → 16.2.12

### Summary Statistics
- Total exports (old): 79
- Total exports (new): 83
- Added: 4
- Removed: 0
- Modified: 0
- Unchanged: 79

### ✅ Added Exports
- `authenticationInterceptor`
- `noopInterceptor`
- `withFetch`
- `ɵwithHttpTransferCache`


# API Changes: @angular/compiler
## Version: 15.2.10 → 16.2.12

### Summary Statistics
- Total exports (old): 177
- Total exports (new): 192
- Added: 18
- Removed: 3
- Modified: 0
- Unchanged: 174

### ✅ Added Exports
- `Block`
- `BlockGroup`
- `BlockParameter`
- `BoundDeferredTrigger`
- `DeferredBlock`
- `DeferredBlockError`
- `DeferredBlockLoading`
- `DeferredBlockPlaceholder`
- `DeferredTrigger`
- `DynamicImportExpr`
- `HoverDeferredTrigger`
- `IdleDeferredTrigger`
- `ImmediateDeferredTrigger`
- `InteractionDeferredTrigger`
- `TimerDeferredTrigger`
- `TransplantedType`
- `ViewportDeferredTrigger`
- `transplantedType`

### ❌ Removed Exports (Breaking Changes)
- `NullVisitor`
- `TransformVisitor`
- `transformAll`


# API Changes: @angular/compiler-cli
## Version: 15.2.10 → 16.2.12

### Summary Statistics
- Total exports (old): 846
- Total exports (new): 650
- Added: 9
- Removed: 205
- Modified: 18
- Unchanged: 623

### ✅ Added Exports
- `DeferredSymbolTracker`
- `ExportedProviderStatusResolver`
- `InputMapping`
- `InputTransform`
- `TypeEmitter`
- `canEmitType`
- `compileInputTransformFields`
- `getContainingImportDeclaration`
- `parseFieldStringArrayValue`

### ❌ Removed Exports (Breaking Changes)
- `...`
- `AnalyzeEntryPointsFn`
- `AssignmentStatement`
- `AsyncNgccOptions`
- `BaseDeclaration`
- `BaseDecorator`
- `BasePlain`
- `BundleProgram`
- `CleaningStrategy`
- `CompileFn`
- `CompiledClass`
- `CompiledFile`
- `ConcreteDeclaration`
- `ConcreteDecorator`
- `CreateCompileFn`
- `CreateTaskCompletedCallback`
- `DecorateHelperEntry`
- `DecorationAnalyses`
- `DecoratorCall`
- `DefinePropertyReexportStatement`
- `DependencyDiagnostics`
- `DependencyHost`
- `DependencyInfo`
- `DerivedDir`
- `DownleveledEnum`
- `DtsClassInfo`
- `EntryPoint`
- `EntryPointBundle`
- `EntryPointFinder`
- `EntryPointFormat`
- `EntryPointJsonProperty`
- `EntryPointManifestFile`
- `EntryPointPackageJson`
- `EntryPointPaths`
- `EntryPointWithDependencies`
- `EnumMember`
- `EnumMemberAssignment`
- `ErrorMessage`
- `Executor`
- `ExportDeclaration`
- `ExportInfo`
- `ExportsAssignment`
- `ExportsDeclaration`
- `ExportsStatement`
- `FactoryGenerator`
- `FactoryInfo`
- `FactoryTracker`
- `FileToWrite`
- `FileWriter`
- `GetEntryPointResult`
- ... and 155 more

### ⚠️ Modified Exports (Potential Breaking Changes)

#### `DeclarationNode`
  - Signature modified
  - **Old**: `type DeclarationNode = ts.Declaration | ts.Expression`
  - **New**: `type DeclarationNode = ts.Declaration`

#### `Logger`
  - Type changed from 'export' to 'interface'
  - Signature modified
  - **Old**: `export {Logger}`
  - **New**: `interface Logger { level: LogLevel; debug(...args: string[]): void; info(...args: string[]): void; warn(...args: string[]): void; error(...args: string[]): void; }`

#### `ComponentMetadataResolvedFields`
  - Signature modified
  - **Old**: `type ComponentMetadataResolvedFields = SubsetOfKeys<R3ComponentMetadata<R3TemplateDependencyMetadata>, 'declarations' | 'declarationListEmitMode'>`
  - **New**: `type ComponentMetadataResolvedFields = SubsetOfKeys<R3ComponentMetadata<R3TemplateDependencyMetadata>, 'declarations' | 'declarationListEmitMode' | 'deferBlocks' | 'deferrableDeclToImportDecl'>`

#### `SourceMapInfo`
  - Added members: origin
  - Removed members: isInline, map, source
  - **Old**: `interface SourceMapInfo { source: string; map: mapHelpers.SourceMapConverter | null; isInline: boolean; }`
  - **New**: `interface SourceMapInfo { /** From where the content for this source-map came. */ origin: ContentOrigin; }`

#### `translateType`
  - Parameters changed: type: o.Type, imports: ImportManager -> type: o.Type, contextFile: ts.SourceFile, reflector: ReflectionHost, refEmitter: ReferenceEmitter, imports: ImportManager
  - **Old**: `function translateType(type: o.Type, imports: ImportManager): ts.TypeNode`
  - **New**: `function translateType(type: o.Type, contextFile: ts.SourceFile, reflector: ReflectionHost, refEmitter: ReferenceEmitter, imports: ImportManager): ts.TypeNode`

#### `ClassSymbol`
  - Type changed from 'type' to 'interface'
  - Signature modified
  - **Old**: `type ClassSymbol = ts.Symbol & { valueDeclaration: ClassDeclaration`
  - **New**: `interface ClassSymbol { /** The `ts.Type` of class. */ tsType: ts.Type; /** The `ts.Symbol` for class. */ tsSymbol: SymbolWithValueDeclaration; /** The position for the variable declaration for the class instance. */ tcbLoca... }`

#### `Decorator`
  - Type changed from 'type' to 'interface'
  - Signature modified
  - **Old**: `type Decorator = ConcreteDecorator | SyntheticDecorator`
  - **New**: `interface Decorator { /** * Name by which the decorator was invoked in the user's code. * * This is distinct from the name by which the decorator was imported (though in practice they * will usually be the same). */ name: ... }`

#### `declarationTransformFactory`
  - Parameters changed: transformRegistry: DtsTransformRegistry, importRewriter: ImportRewriter, importPrefix?: string -> transformRegistry: DtsTransformRegistry, reflector: ReflectionHost, refEmitter: ReferenceEmitter, importRewriter: ImportRewriter, importPrefix?: string
  - **Old**: `function declarationTransformFactory(transformRegistry: DtsTransformRegistry, importRewriter: ImportRewriter, importPrefix?: string): ts.TransformerFactory<ts.SourceFile>`
  - **New**: `function declarationTransformFactory(transformRegistry: DtsTransformRegistry, reflector: ReflectionHost, refEmitter: ReferenceEmitter, importRewriter: ImportRewriter, importPrefix?: string): ts.TransformerFactory<ts.SourceFile>`

#### `CompileResult`
  - Added members: deferrableImports
  - **Old**: `interface CompileResult { name: string; initializer: Expression; statements: Statement[]; type: Type; }`
  - **New**: `interface CompileResult { name: string; initializer: Expression | null; statements: Statement[]; type: Type; deferrableImports: Set<ts.ImportDeclaration> | null; }`

#### `TypeCheckableDirectiveMeta`
  - Added members: isSignal
  - Removed members: decorator
  - **Old**: `interface TypeCheckableDirectiveMeta { ref: Reference<ClassDeclaration>; queries: string[]; inputs: ClassPropertyMapping; outputs: ClassPropertyMapping; isStandalone: boolean; hostDirectives: HostDirectiveMeta[] | null; decorator: ts.Decor... }`
  - **New**: `interface TypeCheckableDirectiveMeta { ref: Reference<ClassDeclaration>; queries: string[]; inputs: ClassPropertyMapping<InputMapping>; outputs: ClassPropertyMapping; isStandalone: boolean; isSignal: boolean; hostDirectives: HostDirectiveM... }`

#### `ExtractTemplateOptions`
  - Added members: enabledBlockTypes
  - **Old**: `interface ExtractTemplateOptions { usePoisonedData: boolean; enableI18nLegacyMessageIdFormat: boolean; i18nNormalizeLineEndingsInICUs: boolean; }`
  - **New**: `interface ExtractTemplateOptions { usePoisonedData: boolean; enableI18nLegacyMessageIdFormat: boolean; i18nNormalizeLineEndingsInICUs: boolean; enabledBlockTypes: Set<string>; }`

#### `compileResults`
  - Parameters changed: fac: CompileResult, def: R3CompiledExpression, metadataStmt: Statement | null, propName: string -> fac: CompileResult, def: R3CompiledExpression, metadataStmt: Statement | null, propName: string, additionalFields: CompileResult[] | null, deferrableImports: Set<ts.ImportDeclaration> | null
  - **Old**: `function compileResults(fac: CompileResult, def: R3CompiledExpression, metadataStmt: Statement | null, propName: string): CompileResult[]`
  - **New**: `function compileResults(fac: CompileResult, def: R3CompiledExpression, metadataStmt: Statement | null, propName: string, additionalFields: CompileResult[] | null, deferrableImports: Set<ts.ImportDeclaration> | null): CompileResult[]`

#### `Declaration`
  - Type changed from 'type' to 'interface'
  - Signature modified
  - **Old**: `type Declaration = ConcreteDeclaration<T> | InlineDeclaration`
  - **New**: `interface Declaration { /** * The absolute module path from which the symbol was imported into the application, if the symbol * was imported via an absolute module (even through a chain of re-exports). If the symbol is part ... }`

#### `extractDirectiveMetadata`
  - Parameters changed: clazz: ClassDeclaration, decorator: Readonly<Decorator | null>, reflector: ReflectionHost, evaluator: PartialEvaluator, refEmitter: ReferenceEmitter, referencesRegistry: ReferencesRegistry, isCore: boolean, flags: HandlerFlags, annotateForClosureCompiler: boolean, defaultSelector?: string | null -> clazz: ClassDeclaration, decorator: Readonly<Decorator | null>, reflector: ReflectionHost, evaluator: PartialEvaluator, refEmitter: ReferenceEmitter, referencesRegistry: ReferencesRegistry, isCore: boolean, annotateForClosureCompiler: boolean, defaultSelector?: string | null
  - **Old**: `function extractDirectiveMetadata(clazz: ClassDeclaration, decorator: Readonly<Decorator | null>, reflector: ReflectionHost, evaluator: PartialEvaluator, refEmitter: ReferenceEmitter, referencesRegistry: ReferencesRegistry, isCore: boolean, flags: HandlerFlags, annotateForClosureCompiler: boolean, defaultSelector?: string | null): `
  - **New**: `function extractDirectiveMetadata(clazz: ClassDeclaration, decorator: Readonly<Decorator | null>, reflector: ReflectionHost, evaluator: PartialEvaluator, refEmitter: ReferenceEmitter, referencesRegistry: ReferencesRegistry, isCore: boolean, annotateForClosureCompiler: boolean, defaultSelector?: string | null): `

#### `stripExtension`
  - Parameters changed: filePath: T -> path: T
  - **Old**: `function stripExtension(filePath: T): T`
  - **New**: `function stripExtension(path: T): T`

#### `isAssignment`
  - Return type changed: node is ts.AssignmentExpression<ts.EqualsToken> -> node is ts.BinaryExpression
  - **Old**: `function isAssignment(node: ts.Node): node is ts.AssignmentExpression<ts.EqualsToken>`
  - **New**: `function isAssignment(node: ts.Node): node is ts.BinaryExpression`

#### `toR3Reference`
  - Parameters changed: origin: ts.Node, valueRef: Reference, typeRef: Reference, valueContext: ts.SourceFile, typeContext: ts.SourceFile, refEmitter: ReferenceEmitter -> origin: ts.Node, ref: Reference, context: ts.SourceFile, refEmitter: ReferenceEmitter
  - **Old**: `function toR3Reference(origin: ts.Node, valueRef: Reference, typeRef: Reference, valueContext: ts.SourceFile, typeContext: ts.SourceFile, refEmitter: ReferenceEmitter): R3Reference`
  - **New**: `function toR3Reference(origin: ts.Node, ref: Reference, context: ts.SourceFile, refEmitter: ReferenceEmitter): R3Reference`

#### `extractDirectiveTypeCheckMeta`
  - Parameters changed: node: ClassDeclaration, inputs: ClassPropertyMapping, reflector: ReflectionHost -> node: ClassDeclaration, inputs: ClassPropertyMapping<InputMapping>, reflector: ReflectionHost
  - **Old**: `function extractDirectiveTypeCheckMeta(node: ClassDeclaration, inputs: ClassPropertyMapping, reflector: ReflectionHost): DirectiveTypeCheckMeta`
  - **New**: `function extractDirectiveTypeCheckMeta(node: ClassDeclaration, inputs: ClassPropertyMapping<InputMapping>, reflector: ReflectionHost): DirectiveTypeCheckMeta`


# API Changes: @angular/core
## Version: 15.2.10 → 16.2.12

### Summary Statistics
- Total exports (old): 245
- Total exports (new): 267
- Added: 24
- Removed: 2
- Modified: 2
- Unchanged: 241

### ✅ Added Exports
- `ChildComponent`
- `MyChartCmp`
- `MyComponent`
- `ParentComponent`
- `afterNextRender`
- `afterRender`
- `assertInInjectionContext`
- `booleanAttribute`
- `isSignal`
- `makeStateKey`
- `mergeApplicationConfig`
- `numberAttribute`
- `provideZoneChangeDetection`
- `signal`
- `takeUntilDestroyed`
- `toObservable`
- `toSignal`
- `ɵannotateForHydration`
- `ɵsetAlternateWeakRefImpl`
- `ɵsetInjectorProfilerContext`
- `ɵwithDomHydration`
- `ɵɵInputTransformsFeature`
- `ɵɵdefer`
- `ɵɵsetNgModuleScope`

### ❌ Removed Exports (Breaking Changes)
- `ɵcoerceToBoolean`
- `ɵgetDebugNodeR2`

### ⚠️ Modified Exports (Potential Breaking Changes)

#### `ɵisSubscribable`
  - Parameters changed: obj: any | Subscribable<any> -> obj: any | Subscribable<T>
  - Return type changed: obj is Subscribable<any> -> obj is Subscribable<T>
  - **Old**: `function ɵisSubscribable(obj: any | Subscribable<any>): obj is Subscribable<any>`
  - **New**: `function ɵisSubscribable(obj: any | Subscribable<T>): obj is Subscribable<T>`

#### `ɵcreateInjector`
  - Parameters changed: defType: any, parent?: Injector | null, additionalProviders?: StaticProvider[] | null, name?: string -> defType: any, parent?: Injector | null, additionalProviders?: Array<Provider | StaticProvider> | null, name?: string
  - **Old**: `function ɵcreateInjector(defType: any, parent?: Injector | null, additionalProviders?: StaticProvider[] | null, name?: string): Injector`
  - **New**: `function ɵcreateInjector(defType: any, parent?: Injector | null, additionalProviders?: Array<Provider | StaticProvider> | null, name?: string): Injector`


# API Changes: @angular/forms
## Version: 15.2.10 → 16.2.12

### Summary Statistics
- Total exports (old): 61
- Total exports (new): 61
- Added: 0
- Removed: 0
- Modified: 0
- Unchanged: 61


# API Changes: @angular/platform-browser
## Version: 15.2.10 → 16.2.12

### Summary Statistics
- Total exports (old): 15
- Total exports (new): 14
- Added: 4
- Removed: 5
- Modified: 0
- Unchanged: 10

### ✅ Added Exports
- `AppModule`
- `provideClientHydration`
- `withNoDomReuse`
- `withNoHttpTransferCache`

### ❌ Removed Exports (Breaking Changes)
- `makeStateKey`
- `ɵescapeHtml`
- `ɵflattenStyles`
- `ɵshimContentAttribute`
- `ɵshimHostAttribute`


# API Changes: @angular/platform-browser-dynamic
## Version: 15.2.10 → 16.2.12

### Summary Statistics
- Total exports (old): 0
- Total exports (new): 0
- Added: 0
- Removed: 0
- Modified: 0
- Unchanged: 0


# API Changes: @angular/router
## Version: 15.2.10 → 16.2.12

### Summary Statistics
- Total exports (old): 28
- Total exports (new): 34
- Added: 8
- Removed: 2
- Modified: 1
- Unchanged: 25

### ✅ Added Exports
- `INPUT_BINDER`
- `RoutedComponentInputBinder`
- `mapToCanActivate`
- `mapToCanActivateChild`
- `mapToCanDeactivate`
- `mapToCanMatch`
- `mapToResolve`
- `withComponentInputBinding`

### ❌ Removed Exports (Breaking Changes)
- `ɵflatten`
- `ɵwithPreloading`

### ⚠️ Modified Exports (Potential Breaking Changes)

#### `withPreloading`
  - Type changed from 'export' to 'function'
  - Signature modified
  - **Old**: `export {withPreloading}`
  - **New**: `function withPreloading(preloadingStrategy: Type<PreloadingStrategy>): PreloadingFeature`

