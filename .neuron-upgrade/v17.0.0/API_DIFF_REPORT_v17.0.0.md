# API Surface Diff Report (Version: 16.0.0 -> 17.0.0)
 - **Total Diffs:** 11


________________________________________________________


# API Changes: @angular-devkit/build-angular
## Version: 16.2.16 → 17.3.17

### Summary Statistics
- Total exports (old): 272
- Total exports (new): 328
- Added: 66
- Removed: 10
- Modified: 32
- Unchanged: 230

### ✅ Added Exports
- `AngularMemoryPluginOptions`
- `ApplicationBuilderExtensions`
- `ApplicationBuilderOptions`
- `ApplicationBuilderOutput`
- `Browsers`
- `BudgetAsset`
- `BudgetChunk`
- `BudgetStats`
- `BuildOutputAsset`
- `BuildOutputFile`
- `BundlerOptionsFactory`
- `CacheStore`
- `CssInlineFontsPluginOptions`
- `DiagnosticModes`
- `ESMInMemoryFileLoaderWorkerData`
- `ExternalResultMetadata`
- `I18nInlinerOptions`
- `InitRequest`
- `MainServerBundleExports`
- `NormalizedExtractI18nOptions`
- `NormalizedOutputOptions`
- `OutputPathClass`
- `OutputPathUnion`
- `PostcssConfiguration`
- `PrebundleClass`
- `PrebundleUnion`
- `RenderUtilsServerBundleExports`
- `RenderWorkerData`
- `RoutersExtractorWorkerResult`
- `RoutesExtractorWorkerData`
- `SSRDevServerBuilderOptions`
- `SSRDevServerBuilderOutput`
- `Threshold`
- `WtrBuilderOptions`
- `convertOutputFile`
- `createAngularCompilation`
- `createAngularLocaleDataPlugin`
- `createAngularMemoryPlugin`
- `createBrowserPolyfillBundleOptions`
- `createCssInlineFontsPlugin`
- `createJsonBuildManifest`
- `createOutputFileFromData`
- `createServerPolyfillBundleOptions`
- `diagnose`
- `emit`
- `executeDevServer`
- `executePostBundleSteps`
- `executeSSRDevServerBuilder`
- `extractMessages`
- `generateBudgetStats`
- ... and 16 more

### ❌ Removed Exports (Breaking Changes)
- `AotCompilation`
- `FileImporterWithRequestContextOptions`
- `JitCompilation`
- `WorkerData`
- `bundleComponentStylesheet`
- `findImports`
- `removeColor`
- `serveWithVite`
- `setupServer`
- `stripBom`

### ⚠️ Modified Exports (Potential Breaking Changes)

#### `logBuildStats`
  - Parameters changed: context: BuilderContext, metafile: Metafile, initial: Map<string, InitialFileRecord>, estimatedTransferSizes?: Map<string, number> -> metafile: Metafile, initial: Map<string, InitialFileRecord>, budgetFailures: BudgetCalculatorResult[] | undefined, colors: boolean, changedFiles?: Set<string>, estimatedTransferSizes?: Map<string, number>, ssrOutputEnabled?: boolean, verbose?: boolean
  - Return type changed: void -> string
  - **Old**: `function logBuildStats(context: BuilderContext, metafile: Metafile, initial: Map<string, InitialFileRecord>, estimatedTransferSizes?: Map<string, number>): void`
  - **New**: `function logBuildStats(metafile: Metafile, initial: Map<string, InitialFileRecord>, budgetFailures: BudgetCalculatorResult[] | undefined, colors: boolean, changedFiles?: Set<string>, estimatedTransferSizes?: Map<string, number>, ssrOutputEnabled?: boolean, verbose?: boolean): string`

#### `generateIndexHtml`
  - Parameters changed: initialFiles: Map<string, InitialFileRecord>, executionResult: ExecutionResult, buildOptions: NormalizedApplicationBuildOptions -> initialFiles: Map<string, InitialFileRecord>, outputFiles: BuildOutputFile[], buildOptions: NormalizedApplicationBuildOptions, lang?: string
  - **Old**: `function generateIndexHtml(initialFiles: Map<string, InitialFileRecord>, executionResult: ExecutionResult, buildOptions: NormalizedApplicationBuildOptions): Promise<`
  - **New**: `function generateIndexHtml(initialFiles: Map<string, InitialFileRecord>, outputFiles: BuildOutputFile[], buildOptions: NormalizedApplicationBuildOptions, lang?: string): Promise<`

#### `createGlobalStylesBundleOptions`
  - Parameters changed: options: NormalizedApplicationBuildOptions, target: string[], initial: boolean, cache?: LoadResultCache -> options: NormalizedApplicationBuildOptions, target: string[], initial: boolean
  - Return type changed: BuildOptions | undefined -> BundlerOptionsFactory | undefined
  - **Old**: `function createGlobalStylesBundleOptions(options: NormalizedApplicationBuildOptions, target: string[], initial: boolean, cache?: LoadResultCache): BuildOptions | undefined`
  - **New**: `function createGlobalStylesBundleOptions(options: NormalizedApplicationBuildOptions, target: string[], initial: boolean): BundlerOptionsFactory | undefined`

#### `logMessages`
  - Parameters changed: context: BuilderContext, { errors, warnings }: {
    errors?: PartialMessage[];
    warnings?: PartialMessage[];
} -> logger: logging.LoggerApi, executionResult: ExecutionResult, color?: boolean, jsonLogs?: boolean
  - **Old**: `function logMessages(context: BuilderContext, { errors, warnings }: {
    errors?: PartialMessage[];
    warnings?: PartialMessage[];
}): Promise<void>`
  - **New**: `function logMessages(logger: logging.LoggerApi, executionResult: ExecutionResult, color?: boolean, jsonLogs?: boolean): Promise<void>`

#### `logBuilderStatusWarnings`
  - Parameters changed: options: BrowserBuilderOptions, context: BuilderContext -> options: BrowserBuilderOptions, { logger }: BuilderContext
  - **Old**: `function logBuilderStatusWarnings(options: BrowserBuilderOptions, context: BuilderContext): void`
  - **New**: `function logBuilderStatusWarnings(options: BrowserBuilderOptions, { logger }: BuilderContext): void`

#### `Schema`
  - Removed members: aot
  - **Old**: `interface Schema { /** * A list of CommonJS packages that are allowed to be used without a build time warning. */ allowedCommonJsDependencies?: string[]; /** * Build using Ahead of Time compilation. */ aot?: boolean; /*... }`
  - **New**: `interface Schema { /** * A list of CommonJS or AMD packages that are allowed to be used without a build time * warning. Use `'*'` to allow all. */ allowedCommonJsDependencies?: string[]; /** * Build using Ahead of Time ... }`

#### `checkBudgets`
  - Parameters changed: budgets: Budget[], webpackStats: StatsCompilation -> budgets: Budget[], stats: BudgetStats, checkComponentStyles?: boolean
  - **Old**: `function checkBudgets(budgets: Budget[], webpackStats: StatsCompilation): IterableIterator<BudgetCalculatorResult>`
  - **New**: `function checkBudgets(budgets: Budget[], stats: BudgetStats, checkComponentStyles?: boolean): IterableIterator<BudgetCalculatorResult>`

#### `convertTypeScriptDiagnostic`
  - Parameters changed: diagnostic: Diagnostic -> typescript: typeof ts, diagnostic: ts.Diagnostic
  - **Old**: `function convertTypeScriptDiagnostic(diagnostic: Diagnostic): PartialMessage`
  - **New**: `function convertTypeScriptDiagnostic(typescript: typeof ts, diagnostic: ts.Diagnostic): PartialMessage`

#### `RebuildState`
  - Added members: previousOutputHashes
  - **Old**: `interface RebuildState { rebuildContexts: BundlerContext[]; codeBundleCache?: SourceFileCache; fileChanges: ChangedFiles; }`
  - **New**: `interface RebuildState { rebuildContexts: BundlerContext[]; codeBundleCache?: SourceFileCache; fileChanges: ChangedFiles; previousOutputHashes: Map<string, string>; }`

#### `deleteOutputDir`
  - Parameters changed: root: string, outputPath: string -> root: string, outputPath: string, emptyOnlyDirectories?: string[]
  - Return type changed: void -> Promise<void>
  - **Old**: `function deleteOutputDir(root: string, outputPath: string): void`
  - **New**: `function deleteOutputDir(root: string, outputPath: string, emptyOnlyDirectories?: string[]): Promise<void>`

#### `buildApplication`
  - Parameters changed: options: ApplicationBuilderOptions, context: BuilderContext -> options: ApplicationBuilderOptions, context: BuilderContext, extensions?: ApplicationBuilderExtensions
  - Return type changed: AsyncIterable<BuilderOutput & -> AsyncIterable<ApplicationBuilderOutput>
  - **Old**: `function buildApplication(options: ApplicationBuilderOptions, context: BuilderContext): AsyncIterable<BuilderOutput &`
  - **New**: `function buildApplication(options: ApplicationBuilderOptions, context: BuilderContext, extensions?: ApplicationBuilderExtensions): AsyncIterable<ApplicationBuilderOutput>`

#### `normalizeOptions`
  - Parameters changed: context: BuilderContext, projectName: string, options: ApplicationBuilderInternalOptions -> context: BuilderContext, projectName: string, options: ExtractI18nOptions
  - **Old**: `function normalizeOptions(context: BuilderContext, projectName: string, options: ApplicationBuilderInternalOptions): Promise<`
  - **New**: `function normalizeOptions(context: BuilderContext, projectName: string, options: ExtractI18nOptions): Promise<`

#### `prerenderPages`
  - Parameters changed: workspaceRoot: string, tsConfigPath: string, appShellOptions: AppShellOptions | undefined, prerenderOptions: PrerenderOptions | undefined, outputFiles: Readonly<OutputFile[]>, document: string, inlineCriticalCss?: boolean, maxThreads?: number -> workspaceRoot: string, appShellOptions: AppShellOptions | undefined, prerenderOptions: PrerenderOptions | undefined, outputFiles: Readonly<BuildOutputFile[]>, assets: Readonly<BuildOutputAsset[]>, document: string, sourcemap?: boolean, inlineCriticalCss?: boolean, maxThreads?: number, verbose?: boolean
  - **Old**: `function prerenderPages(workspaceRoot: string, tsConfigPath: string, appShellOptions: AppShellOptions | undefined, prerenderOptions: PrerenderOptions | undefined, outputFiles: Readonly<OutputFile[]>, document: string, inlineCriticalCss?: boolean, maxThreads?: number): Promise<`
  - **New**: `function prerenderPages(workspaceRoot: string, appShellOptions: AppShellOptions | undefined, prerenderOptions: PrerenderOptions | undefined, outputFiles: Readonly<BuildOutputFile[]>, assets: Readonly<BuildOutputAsset[]>, document: string, sourcemap?: boolean, inlineCriticalCss?: boolean, maxThreads?: number, verbose?: boolean): Promise<`

#### `RenderResult`
  - Removed members: content
  - **Old**: `interface RenderResult { errors?: string[]; warnings?: string[]; content?: string; }`
  - **New**: `interface RenderResult { errors?: string[]; warnings?: string[]; }`

#### `createExternalPackagesPlugin`
  - Parameters changed:  -> options?: {
    exclude?: string[];
}
  - **Old**: `function createExternalPackagesPlugin(): Plugin`
  - **New**: `function createExternalPackagesPlugin(options?: {
    exclude?: string[];
}): Plugin`

#### `writeResultFiles`
  - Parameters changed: outputFiles: OutputFile[], assetFiles: {
    source: string;
    destination: string;
}[] | undefined, outputPath: string -> outputFiles: BuildOutputFile[], assetFiles: BuildOutputAsset[] | undefined, { base, browser, server }: NormalizedOutputOptions
  - **Old**: `function writeResultFiles(outputFiles: OutputFile[], assetFiles: {
    source: string;
    destination: string;
}[] | undefined, outputPath: string): Promise<void>`
  - **New**: `function writeResultFiles(outputFiles: BuildOutputFile[], assetFiles: BuildOutputAsset[] | undefined, { base, browser, server }: NormalizedOutputOptions): Promise<void>`

#### `createWatcher`
  - Parameters changed: options?: {
    polling?: boolean;
    interval?: number;
    ignored?: string[];
} -> options?: {
    polling?: boolean;
    interval?: number;
    ignored?: string[];
    followSymlinks?: boolean;
}
  - **Old**: `function createWatcher(options?: {
    polling?: boolean;
    interval?: number;
    ignored?: string[];
}): BuildWatcher`
  - **New**: `function createWatcher(options?: {
    polling?: boolean;
    interval?: number;
    ignored?: string[];
    followSymlinks?: boolean;
}): BuildWatcher`

#### `setupJitPluginCallbacks`
  - Parameters changed: build: PluginBuild, styleOptions: BundleStylesheetOptions & {
    inlineStyleLanguage: string;
}, stylesheetResourceFiles: OutputFile[], cache?: LoadResultCache -> build: PluginBuild, stylesheetBundler: ComponentStylesheetBundler, additionalResultFiles: Map<string, {
    outputFiles?: OutputFile[];
    metafile?: Metafile;
}>, inlineStyleLanguage: string, loadCache?: LoadResultCache
  - **Old**: `function setupJitPluginCallbacks(build: PluginBuild, styleOptions: BundleStylesheetOptions & {
    inlineStyleLanguage: string;
}, stylesheetResourceFiles: OutputFile[], cache?: LoadResultCache): void`
  - **New**: `function setupJitPluginCallbacks(build: PluginBuild, stylesheetBundler: ComponentStylesheetBundler, additionalResultFiles: Map<string, {
    outputFiles?: OutputFile[];
    metafile?: Metafile;
}>, inlineStyleLanguage: string, loadCache?: LoadResultCache): void`

#### `InitialFileRecord`
  - Added members: serverFile
  - **Old**: `interface InitialFileRecord { entrypoint: boolean; name?: string; type: 'script' | 'style'; external?: boolean; }`
  - **New**: `interface InitialFileRecord { entrypoint: boolean; name?: string; type: 'script' | 'style'; external?: boolean; serverFile: boolean; }`

#### `serveWebpackBrowser`
  - Type changed from 'export' to 'function'
  - Signature modified
  - **Old**: `export {serveWebpackBrowser}`
  - **New**: `function serveWebpackBrowser(options: NormalizedDevServerOptions, builderName: string, context: BuilderContext, transforms?: {
    webpackConfiguration?: ExecutionTransformer<webpack.Configuration>;
    logging?: WebpackLoggingCallback;
    indexHtml?: IndexHtmlTransform;
}): Observable<DevServerBuilderOutput>`

#### `buildApplicationInternal`
  - Parameters changed: options: ApplicationBuilderInternalOptions, context: BuilderContext, infrastructureSettings?: {
    write?: boolean;
} -> options: ApplicationBuilderInternalOptions, context: BuilderContext & {
    signal?: AbortSignal;
}, infrastructureSettings?: {
    write?: boolean;
}, extensions?: ApplicationBuilderExtensions
  - Return type changed: AsyncIterable<BuilderOutput & -> AsyncIterable<ApplicationBuilderOutput>
  - **Old**: `function buildApplicationInternal(options: ApplicationBuilderInternalOptions, context: BuilderContext, infrastructureSettings?: {
    write?: boolean;
}): AsyncIterable<BuilderOutput &`
  - **New**: `function buildApplicationInternal(options: ApplicationBuilderInternalOptions, context: BuilderContext & {
    signal?: AbortSignal;
}, infrastructureSettings?: {
    write?: boolean;
}, extensions?: ApplicationBuilderExtensions): AsyncIterable<ApplicationBuilderOutput>`

#### `augmentAppWithServiceWorkerEsbuild`
  - Parameters changed: workspaceRoot: string, configPath: string, baseHref: string, outputFiles: OutputFile[], assetFiles: {
    source: string;
    destination: string;
}[] -> workspaceRoot: string, configPath: string, baseHref: string, indexHtml: string | undefined, outputFiles: BuildOutputFile[], assetFiles: BuildOutputAsset[]
  - **Old**: `function augmentAppWithServiceWorkerEsbuild(workspaceRoot: string, configPath: string, baseHref: string, outputFiles: OutputFile[], assetFiles: {
    source: string;
    destination: string;
}[]): Promise<`
  - **New**: `function augmentAppWithServiceWorkerEsbuild(workspaceRoot: string, configPath: string, baseHref: string, indexHtml: string | undefined, outputFiles: BuildOutputFile[], assetFiles: BuildOutputAsset[]): Promise<`

#### `PrerenderClass`
  - Removed members: routes
  - **Old**: `interface PrerenderClass { /** * Whether the builder should statically discover routes. */ discoverRoutes?: boolean; /** * The routes to render. */ routes?: string[]; /** * The path to a file containing routes separated by newl... }`
  - **New**: `interface PrerenderClass { /** * Whether the builder should process the Angular Router configuration to find all * unparameterized routes and prerender them. */ discoverRoutes?: boolean; /** * The path to a file that contains a... }`

#### `createGlobalScriptsBundleOptions`
  - Parameters changed: options: NormalizedApplicationBuildOptions, initial: boolean, loadCache?: LoadResultCache -> options: NormalizedApplicationBuildOptions, target: string[], initial: boolean
  - Return type changed: BuildOptions | undefined -> BundlerOptionsFactory | undefined
  - **Old**: `function createGlobalScriptsBundleOptions(options: NormalizedApplicationBuildOptions, initial: boolean, loadCache?: LoadResultCache): BuildOptions | undefined`
  - **New**: `function createGlobalScriptsBundleOptions(options: NormalizedApplicationBuildOptions, target: string[], initial: boolean): BundlerOptionsFactory | undefined`

#### `buildEsbuildBrowser`
  - Parameters changed: userOptions: BrowserBuilderOptions, context: BuilderContext, infrastructureSettings?: {
    write?: boolean;
} -> userOptions: BrowserBuilderOptions, context: BuilderContext, infrastructureSettings?: {
    write?: boolean;
}, plugins?: Plugin[]
  - **Old**: `function buildEsbuildBrowser(userOptions: BrowserBuilderOptions, context: BuilderContext, infrastructureSettings?: {
    write?: boolean;
}): AsyncIterable<BuilderOutput &`
  - **New**: `function buildEsbuildBrowser(userOptions: BrowserBuilderOptions, context: BuilderContext, infrastructureSettings?: {
    write?: boolean;
}, plugins?: Plugin[]): AsyncIterable<BuilderOutput &`

#### `createOutputFileFromText`
  - Parameters changed: path: string, text: string -> path: string, text: string, type: BuildOutputFileType
  - Return type changed: OutputFile -> BuildOutputFile
  - **Old**: `function createOutputFileFromText(path: string, text: string): OutputFile`
  - **New**: `function createOutputFileFromText(path: string, text: string, type: BuildOutputFileType): BuildOutputFile`

#### `findTestFiles`
  - Parameters changed: options: JestBuilderOptions, workspaceRoot: string, glob?: typeof fastGlob -> include: string[], exclude: string[], workspaceRoot: string, glob?: typeof fastGlob
  - **Old**: `function findTestFiles(options: JestBuilderOptions, workspaceRoot: string, glob?: typeof fastGlob): Promise<Set<string>>`
  - **New**: `function findTestFiles(include: string[], exclude: string[], workspaceRoot: string, glob?: typeof fastGlob): Promise<Set<string>>`

#### `BundleStylesheetOptions`
  - Added members: inlineFonts
  - **Old**: `interface BundleStylesheetOptions { workspaceRoot: string; optimization: boolean; preserveSymlinks?: boolean; sourcemap: boolean | 'external' | 'inline'; outputNames: { bundles: string; media: string; }`
  - **New**: `interface BundleStylesheetOptions { workspaceRoot: string; optimization: boolean; inlineFonts: boolean; preserveSymlinks?: boolean; sourcemap: boolean | 'external' | 'inline' | 'linked'; outputNames: { bundles: string; media: string; }`

#### `ExtractI18nBuilderOptions`
  - Type changed from 'type' to 'export'
  - Signature modified
  - **Old**: `type ExtractI18nBuilderOptions = Schema`
  - **New**: `export {ExtractI18nBuilderOptions}`

#### `RenderOptions`
  - Added members: deployUrl, indexFile, minifyCss, outputPath, serverBundlePath
  - Removed members: document, loadBundle, outputFiles, path, serverContext
  - **Old**: `interface RenderOptions { route: string; serverContext: ServerContext; outputFiles: Record<string, string>; document: string; inlineCriticalCss?: boolean; loadBundle?: (path: string) => Promise<MainServerBundleExports>; }`
  - **New**: `interface RenderOptions { indexFile: string; deployUrl: string; inlineCriticalCss: boolean; minifyCss: boolean; outputPath: string; serverBundlePath: string; route: string; }`

#### `execute`
  - Parameters changed: options: NgPackagrBuilderOptions, context: BuilderContext -> options: PrerenderBuilderOptions, context: BuilderContext
  - Return type changed: Observable<BuilderOutput> -> Promise<PrerenderBuilderOutput>
  - **Old**: `function execute(options: NgPackagrBuilderOptions, context: BuilderContext): Observable<BuilderOutput>`
  - **New**: `function execute(options: PrerenderBuilderOptions, context: BuilderContext): Promise<PrerenderBuilderOutput>`

#### `LoadResultCache`
  - Added members: watchFiles
  - **Old**: `interface LoadResultCache { get(path: string): OnLoadResult | undefined; put(path: string, result: OnLoadResult): Promise<void>; }`
  - **New**: `interface LoadResultCache { get(path: string): OnLoadResult | undefined; put(path: string, result: OnLoadResult): Promise<void>; readonly watchFiles: ReadonlyArray<string>; }`


# API Changes: @angular/animations
## Version: 16.2.12 → 17.3.12

### Summary Statistics
- Total exports (old): 19
- Total exports (new): 22
- Added: 3
- Removed: 0
- Modified: 0
- Unchanged: 19

### ✅ Added Exports
- `ɵcamelCaseToDashCase`
- `ɵcreateEngine`
- `ɵvalidateWebAnimatableStyleProperty`


# API Changes: @angular/cli
## Version: 16.2.16 → 17.3.17

### Summary Statistics
- Total exports (old): 93
- Total exports (new): 95
- Added: 2
- Removed: 0
- Modified: 0
- Unchanged: 93

### ✅ Added Exports
- `getEOL`
- `loadEsmModule`


# API Changes: @angular/common
## Version: 16.2.12 → 17.3.12

### Summary Statistics
- Total exports (old): 83
- Total exports (new): 88
- Added: 5
- Removed: 0
- Modified: 2
- Unchanged: 81

### ✅ Added Exports
- `IMAGE_CONFIG`
- `ImageConfig`
- `provideNetlifyLoader`
- `ɵnormalizeQueryParams`
- `ɵprovideFakePlatformNavigation`

### ⚠️ Modified Exports (Potential Breaking Changes)

#### `ɵwithHttpTransferCache`
  - Parameters changed:  -> cacheOptions: HttpTransferCacheOptions
  - **Old**: `function ɵwithHttpTransferCache(): Provider[]`
  - **New**: `function ɵwithHttpTransferCache(cacheOptions: HttpTransferCacheOptions): Provider[]`

#### `withXsrfConfiguration`
  - Parameters changed: { cookieName, headerName }: {
    cookieName?: string;
    headerName?: string;
} -> { cookieName, headerName, }: {
    cookieName?: string;
    headerName?: string;
}
  - **Old**: `function withXsrfConfiguration({ cookieName, headerName }: {
    cookieName?: string;
    headerName?: string;
}): HttpFeature<HttpFeatureKind.CustomXsrfConfiguration>`
  - **New**: `function withXsrfConfiguration({ cookieName, headerName, }: {
    cookieName?: string;
    headerName?: string;
}): HttpFeature<HttpFeatureKind.CustomXsrfConfiguration>`


# API Changes: @angular/compiler
## Version: 16.2.12 → 17.3.12

### Summary Statistics
- Total exports (old): 192
- Total exports (new): 210
- Added: 19
- Removed: 1
- Modified: 1
- Unchanged: 190

### ✅ Added Exports
- `ArrowFunctionExpr`
- `BlockNode`
- `BlockPlaceholder`
- `DeferredBlockTriggers`
- `ForLoopBlock`
- `ForLoopBlockContext`
- `ForLoopBlockEmpty`
- `IfBlock`
- `IfBlockBranch`
- `InputFlags`
- `SwitchBlock`
- `SwitchBlockCase`
- `UnknownBlock`
- `arrowFn`
- `compileClassDebugInfo`
- `compileComponentClassMetadata`
- `createCssSelectorFromNode`
- `encapsulateStyle`
- `tmplAstVisitAll`

### ❌ Removed Exports (Breaking Changes)
- `BlockGroup`

### ⚠️ Modified Exports (Potential Breaking Changes)

#### `splitNsName`
  - Parameters changed: elementName: string -> elementName: string, fatal?: boolean
  - **Old**: `function splitNsName(elementName: string): [string | null, string]`
  - **New**: `function splitNsName(elementName: string, fatal?: boolean): [string | null, string]`


# API Changes: @angular/compiler-cli
## Version: 16.2.12 → 17.3.12

### Summary Statistics
- Total exports (old): 650
- Total exports (new): 740
- Added: 96
- Removed: 6
- Modified: 25
- Unchanged: 619

### ✅ Added Exports
- `AliasImportDeclaration`
- `AmbientImport`
- `ClassEntry`
- `ConstantEntry`
- `DecoratorEntry`
- `DecoratorInputTransform`
- `DirectiveEntry`
- `DocEntry`
- `DocsExtractor`
- `EnumEntry`
- `EnumMemberEntry`
- `FunctionEntry`
- `FunctionLike`
- `FunctionWithOverloads`
- `GenericEntry`
- `HostDirectiveMetaForGlobalMode`
- `HostDirectiveMetaForLocalMode`
- `ImportManagerConfig`
- `ImportRequest`
- `ImportedSymbolsTracker`
- `InitializerApiFunction`
- `InitializerApiFunctionEntry`
- `InitializerFunctionMetadata`
- `InterfaceEntry`
- `JsDocTagEntry`
- `LocalCompilationExtraImportsTracker`
- `MemberEntry`
- `MethodEntry`
- `ModelMapping`
- `ModuleName`
- `ParameterEntry`
- `PipeEntry`
- `PropertyEntry`
- `PropertyTransform`
- `QueryFunctionName`
- `ReuseExistingSourceFileImportsTracker`
- `ReuseGeneratedImportsTracker`
- `TemplateSemanticsChecker`
- `TypeAliasEntry`
- `angularJitApplicationTransform`
- `assertLocalCompilationUnresolvedConst`
- `attemptToReuseExistingSourceFileImports`
- `attemptToReuseGeneratedImports`
- `captureGeneratedImport`
- `castAsAny`
- `classMemberAccessLevelToString`
- `coreHasSymbol`
- `coreVersionSupportsFeature`
- `createGenerateUniqueIdentifierHelper`
- `createSyntheticAngularCoreDecoratorAccess`
- ... and 46 more

### ❌ Removed Exports (Breaking Changes)
- `InputTransform`
- `NamedImport`
- `ReferenceEmitEnvironment`
- `addImports`
- `constructorParametersDownlevelTransform`
- `extractQueryMetadata`

### ⚠️ Modified Exports (Potential Breaking Changes)

#### `BinaryOperator`
  - Signature modified
  - **Old**: `type BinaryOperator = '&&' | '>' | '>=' | '&' | '/' | '==' | '===' | '<' | '<=' | '-' | '%' | '*' | '!=' | '!==' | '||' | '+' | '??'`
  - **New**: `type BinaryOperator = '&&' | '>' | '>=' | '&' | '|' | '/' | '==' | '===' | '<' | '<=' | '-' | '%' | '*' | '!=' | '!==' | '||' | '+' | '??'`

#### `ExtractTemplateOptions`
  - Added members: enableBlockSyntax
  - Removed members: enabledBlockTypes
  - **Old**: `interface ExtractTemplateOptions { usePoisonedData: boolean; enableI18nLegacyMessageIdFormat: boolean; i18nNormalizeLineEndingsInICUs: boolean; enabledBlockTypes: Set<string>; }`
  - **New**: `interface ExtractTemplateOptions { usePoisonedData: boolean; enableI18nLegacyMessageIdFormat: boolean; i18nNormalizeLineEndingsInICUs: boolean; enableBlockSyntax: boolean; }`

#### `declarationTransformFactory`
  - Parameters changed: transformRegistry: DtsTransformRegistry, reflector: ReflectionHost, refEmitter: ReferenceEmitter, importRewriter: ImportRewriter, importPrefix?: string -> transformRegistry: DtsTransformRegistry, reflector: ReflectionHost, refEmitter: ReferenceEmitter, importRewriter: ImportRewriter
  - **Old**: `function declarationTransformFactory(transformRegistry: DtsTransformRegistry, reflector: ReflectionHost, refEmitter: ReferenceEmitter, importRewriter: ImportRewriter, importPrefix?: string): ts.TransformerFactory<ts.SourceFile>`
  - **New**: `function declarationTransformFactory(transformRegistry: DtsTransformRegistry, reflector: ReflectionHost, refEmitter: ReferenceEmitter, importRewriter: ImportRewriter): ts.TransformerFactory<ts.SourceFile>`

#### `ComponentMetadataResolvedFields`
  - Signature modified
  - **Old**: `type ComponentMetadataResolvedFields = SubsetOfKeys<R3ComponentMetadata<R3TemplateDependencyMetadata>, 'declarations' | 'declarationListEmitMode' | 'deferBlocks' | 'deferrableDeclToImportDecl'>`
  - **New**: `type ComponentMetadataResolvedFields = SubsetOfKeys<R3ComponentMetadata<R3TemplateDependencyMetadata>, 'declarations' | 'declarationListEmitMode' | 'deferBlocks' | 'deferrableDeclToImportDecl' | 'deferrableTypes' | 'deferBlockDepsEmitMode'...`

#### `extractHostBindings`
  - Parameters changed: members: ClassMember[], evaluator: PartialEvaluator, coreModule: string | undefined, metadata?: Map<string, ts.Expression> -> members: ClassMember[], evaluator: PartialEvaluator, coreModule: string | undefined, compilationMode: CompilationMode, metadata?: Map<string, ts.Expression>
  - **Old**: `function extractHostBindings(members: ClassMember[], evaluator: PartialEvaluator, coreModule: string | undefined, metadata?: Map<string, ts.Expression>): ParsedHostBindings`
  - **New**: `function extractHostBindings(members: ClassMember[], evaluator: PartialEvaluator, coreModule: string | undefined, compilationMode: CompilationMode, metadata?: Map<string, ts.Expression>): ParsedHostBindings`

#### `ivyTransformFactory`
  - Parameters changed: compilation: TraitCompiler, reflector: ReflectionHost, importRewriter: ImportRewriter, defaultImportTracker: DefaultImportTracker, perf: PerfRecorder, isCore: boolean, isClosureCompilerEnabled: boolean -> compilation: TraitCompiler, reflector: ReflectionHost, importRewriter: ImportRewriter, defaultImportTracker: DefaultImportTracker, localCompilationExtraImportsTracker: LocalCompilationExtraImportsTracker | null, perf: PerfRecorder, isCore: boolean, isClosureCompilerEnabled: boolean
  - **Old**: `function ivyTransformFactory(compilation: TraitCompiler, reflector: ReflectionHost, importRewriter: ImportRewriter, defaultImportTracker: DefaultImportTracker, perf: PerfRecorder, isCore: boolean, isClosureCompilerEnabled: boolean): ts.TransformerFactory<ts.SourceFile>`
  - **New**: `function ivyTransformFactory(compilation: TraitCompiler, reflector: ReflectionHost, importRewriter: ImportRewriter, defaultImportTracker: DefaultImportTracker, localCompilationExtraImportsTracker: LocalCompilationExtraImportsTracker | null, perf: PerfRecorder, isCore: boolean, isClosureCompilerEnabled: boolean): ts.TransformerFactory<ts.SourceFile>`

#### `typeToValue`
  - Parameters changed: typeNode: ts.TypeNode | null, checker: ts.TypeChecker -> typeNode: ts.TypeNode | null, checker: ts.TypeChecker, isLocalCompilation: boolean
  - **Old**: `function typeToValue(typeNode: ts.TypeNode | null, checker: ts.TypeChecker): TypeValueReference`
  - **New**: `function typeToValue(typeNode: ts.TypeNode | null, checker: ts.TypeChecker, isLocalCompilation: boolean): TypeValueReference`

#### `mainDiagnosticsForTest`
  - Parameters changed: args: string[], config?: NgcParsedConfiguration, programReuse?: {
    program: api.Program | undefined;
}, modifiedResourceFiles?: Set<string> | null, tsickle?: TsickleModule -> args: string[], config?: NgcParsedConfiguration, programReuse?: {
    program: api.Program | undefined;
}, modifiedResourceFiles?: Set<string> | null
  - **Old**: `function mainDiagnosticsForTest(args: string[], config?: NgcParsedConfiguration, programReuse?: {
    program: api.Program | undefined;
}, modifiedResourceFiles?: Set<string> | null, tsickle?: TsickleModule): `
  - **New**: `function mainDiagnosticsForTest(args: string[], config?: NgcParsedConfiguration, programReuse?: {
    program: api.Program | undefined;
}, modifiedResourceFiles?: Set<string> | null): `

#### `preloadAndParseTemplate`
  - Parameters changed: evaluator: PartialEvaluator, resourceLoader: ResourceLoader, depTracker: DependencyTracker | null, preanalyzeTemplateCache: Map<DeclarationNode, ParsedTemplateWithSource>, node: ClassDeclaration, decorator: Decorator, component: Map<string, ts.Expression>, containingFile: string, defaultPreserveWhitespaces: boolean, options: ExtractTemplateOptions -> evaluator: PartialEvaluator, resourceLoader: ResourceLoader, depTracker: DependencyTracker | null, preanalyzeTemplateCache: Map<DeclarationNode, ParsedTemplateWithSource>, node: ClassDeclaration, decorator: Decorator, component: Map<string, ts.Expression>, containingFile: string, defaultPreserveWhitespaces: boolean, options: ExtractTemplateOptions, compilationMode: CompilationMode
  - **Old**: `function preloadAndParseTemplate(evaluator: PartialEvaluator, resourceLoader: ResourceLoader, depTracker: DependencyTracker | null, preanalyzeTemplateCache: Map<DeclarationNode, ParsedTemplateWithSource>, node: ClassDeclaration, decorator: Decorator, component: Map<string, ts.Expression>, containingFile: string, defaultPreserveWhitespaces: boolean, options: ExtractTemplateOptions): Promise<ParsedTemplateWithSource | null>`
  - **New**: `function preloadAndParseTemplate(evaluator: PartialEvaluator, resourceLoader: ResourceLoader, depTracker: DependencyTracker | null, preanalyzeTemplateCache: Map<DeclarationNode, ParsedTemplateWithSource>, node: ClassDeclaration, decorator: Decorator, component: Map<string, ts.Expression>, containingFile: string, defaultPreserveWhitespaces: boolean, options: ExtractTemplateOptions, compilationMode: CompilationMode): Promise<ParsedTemplateWithSource | null>`

#### `extractDirectiveMetadata`
  - Parameters changed: clazz: ClassDeclaration, decorator: Readonly<Decorator | null>, reflector: ReflectionHost, evaluator: PartialEvaluator, refEmitter: ReferenceEmitter, referencesRegistry: ReferencesRegistry, isCore: boolean, annotateForClosureCompiler: boolean, defaultSelector?: string | null -> clazz: ClassDeclaration, decorator: Readonly<Decorator>, reflector: ReflectionHost, importTracker: ImportedSymbolsTracker, evaluator: PartialEvaluator, refEmitter: ReferenceEmitter, referencesRegistry: ReferencesRegistry, isCore: boolean, annotateForClosureCompiler: boolean, compilationMode: CompilationMode, defaultSelector: string | null, useTemplatePipeline: boolean
  - **Old**: `function extractDirectiveMetadata(clazz: ClassDeclaration, decorator: Readonly<Decorator | null>, reflector: ReflectionHost, evaluator: PartialEvaluator, refEmitter: ReferenceEmitter, referencesRegistry: ReferencesRegistry, isCore: boolean, annotateForClosureCompiler: boolean, defaultSelector?: string | null): `
  - **New**: `function extractDirectiveMetadata(clazz: ClassDeclaration, decorator: Readonly<Decorator>, reflector: ReflectionHost, importTracker: ImportedSymbolsTracker, evaluator: PartialEvaluator, refEmitter: ReferenceEmitter, referencesRegistry: ReferencesRegistry, isCore: boolean, annotateForClosureCompiler: boolean, compilationMode: CompilationMode, defaultSelector: string | null, useTemplatePipeline: boolean): `

#### `Import`
  - Added members: name
  - Removed members: qualifier, specifier
  - **Old**: `interface Import { /** The name of the module that has been imported. */ specifier: string; /** The `ts.Identifier` by which the imported module is known. */ qualifier: ts.Identifier; }`
  - **New**: `interface Import { /** * The name of the imported symbol under which it was exported (not imported). */ name: string; /** * The module from which the symbol was imported. * * This could either be an absolute module name... }`

#### `generateTypeCtorDeclarationFn`
  - Parameters changed: node: ClassDeclaration<ts.ClassDeclaration>, meta: TypeCtorMetadata, nodeTypeRef: ts.EntityName, typeParams: ts.TypeParameterDeclaration[] | undefined -> env: ReferenceEmitEnvironment, meta: TypeCtorMetadata, nodeTypeRef: ts.EntityName, typeParams: ts.TypeParameterDeclaration[] | undefined
  - **Old**: `function generateTypeCtorDeclarationFn(node: ClassDeclaration<ts.ClassDeclaration>, meta: TypeCtorMetadata, nodeTypeRef: ts.EntityName, typeParams: ts.TypeParameterDeclaration[] | undefined): ts.Statement`
  - **New**: `function generateTypeCtorDeclarationFn(env: ReferenceEmitEnvironment, meta: TypeCtorMetadata, nodeTypeRef: ts.EntityName, typeParams: ts.TypeParameterDeclaration[] | undefined): ts.Statement`

#### `isAliasImportDeclaration`
  - Return type changed: node is ts.ImportSpecifier | ts.NamespaceImport | ts.ImportClause -> node is AliasImportDeclaration
  - **Old**: `function isAliasImportDeclaration(node: ts.Node): node is ts.ImportSpecifier | ts.NamespaceImport | ts.ImportClause`
  - **New**: `function isAliasImportDeclaration(node: ts.Node): node is AliasImportDeclaration`

#### `translateExpression`
  - Parameters changed: expression: o.Expression, imports: ImportGenerator<ts.Expression>, options?: TranslatorOptions<ts.Expression> -> contextFile: ts.SourceFile, expression: o.Expression, imports: ImportGenerator<ts.SourceFile, ts.Expression>, options?: TranslatorOptions<ts.Expression>
  - **Old**: `function translateExpression(expression: o.Expression, imports: ImportGenerator<ts.Expression>, options?: TranslatorOptions<ts.Expression>): ts.Expression`
  - **New**: `function translateExpression(contextFile: ts.SourceFile, expression: o.Expression, imports: ImportGenerator<ts.SourceFile, ts.Expression>, options?: TranslatorOptions<ts.Expression>): ts.Expression`

#### `isAngularCore`
  - Return type changed: decorator is Decorator & -> decorator is (Decorator &
  - **Old**: `function isAngularCore(decorator: Decorator): decorator is Decorator &`
  - **New**: `function isAngularCore(decorator: Decorator): decorator is (Decorator &`

#### `ImportRewriter`
  - Added members: specifier, symbol
  - Removed members: all
  - **Old**: `interface ImportRewriter { /** * Should the given symbol be imported at all? * * If `true`, the symbol should be imported from the given specifier. If `false`, the symbol * should be referenced directly, without an import. */ s... }`
  - **New**: `interface ImportRewriter { /** * Optionally rewrite a reference to an imported symbol, changing either the binding prefix or the * symbol name itself. */ rewriteSymbol(symbol: string, specifier: string): string; /** * Optionall... }`

#### `compileResults`
  - Parameters changed: fac: CompileResult, def: R3CompiledExpression, metadataStmt: Statement | null, propName: string, additionalFields: CompileResult[] | null, deferrableImports: Set<ts.ImportDeclaration> | null -> fac: CompileResult, def: R3CompiledExpression, metadataStmt: Statement | null, propName: string, additionalFields: CompileResult[] | null, deferrableImports: Set<ts.ImportDeclaration> | null, debugInfo?: Statement | null
  - **Old**: `function compileResults(fac: CompileResult, def: R3CompiledExpression, metadataStmt: Statement | null, propName: string, additionalFields: CompileResult[] | null, deferrableImports: Set<ts.ImportDeclaration> | null): CompileResult[]`
  - **New**: `function compileResults(fac: CompileResult, def: R3CompiledExpression, metadataStmt: Statement | null, propName: string, additionalFields: CompileResult[] | null, deferrableImports: Set<ts.ImportDeclaration> | null, debugInfo?: Statement | null): CompileResult[]`

#### `HostDirectiveMeta`
  - Removed members: directive, isForwardReference
  - **Old**: `interface HostDirectiveMeta { /** Reference to the host directive class. */ directive: Reference<ClassDeclaration>; /** Whether the reference to the host directive is a forward reference. */ isForwardReference: boolean; /** Inputs... }`
  - **New**: `interface HostDirectiveMeta { /** * Reference to the host directive class. * * Only in local compilation mode this can be Expression * which indicates the expression could not be resolved due to being imported from some external *... }`

#### `StandaloneScope`
  - Added members: deferredDependencies
  - Removed members: isPoisoned
  - **Old**: `interface StandaloneScope { kind: ComponentScopeKind.Standalone; dependencies: Array<DirectiveMeta | PipeMeta | NgModuleMeta>; component: ClassDeclaration; schemas: SchemaMetadata[]; isPoisoned: boolean; }`
  - **New**: `interface StandaloneScope { kind: ComponentScopeKind.Standalone; dependencies: Array<DirectiveMeta | PipeMeta | NgModuleMeta>; deferredDependencies: Array<DirectiveMeta | PipeMeta>; component: ClassDeclaration; schemas: SchemaMe... }`

#### `generateInlineTypeCtor`
  - Parameters changed: node: ClassDeclaration<ts.ClassDeclaration>, meta: TypeCtorMetadata -> env: ReferenceEmitEnvironment, node: ClassDeclaration<ts.ClassDeclaration>, meta: TypeCtorMetadata
  - **Old**: `function generateInlineTypeCtor(node: ClassDeclaration<ts.ClassDeclaration>, meta: TypeCtorMetadata): ts.MethodDeclaration`
  - **New**: `function generateInlineTypeCtor(env: ReferenceEmitEnvironment, node: ClassDeclaration<ts.ClassDeclaration>, meta: TypeCtorMetadata): ts.MethodDeclaration`

#### `extractTemplate`
  - Parameters changed: node: ClassDeclaration, template: TemplateDeclaration, evaluator: PartialEvaluator, depTracker: DependencyTracker | null, resourceLoader: ResourceLoader, options: ExtractTemplateOptions -> node: ClassDeclaration, template: TemplateDeclaration, evaluator: PartialEvaluator, depTracker: DependencyTracker | null, resourceLoader: ResourceLoader, options: ExtractTemplateOptions, compilationMode: CompilationMode
  - **Old**: `function extractTemplate(node: ClassDeclaration, template: TemplateDeclaration, evaluator: PartialEvaluator, depTracker: DependencyTracker | null, resourceLoader: ResourceLoader, options: ExtractTemplateOptions): ParsedTemplateWithSource`
  - **New**: `function extractTemplate(node: ClassDeclaration, template: TemplateDeclaration, evaluator: PartialEvaluator, depTracker: DependencyTracker | null, resourceLoader: ResourceLoader, options: ExtractTemplateOptions, compilationMode: CompilationMode): ParsedTemplateWithSource`

#### `validateAndFlattenComponentImports`
  - Parameters changed: imports: ResolvedValue, expr: ts.Expression -> imports: ResolvedValue, expr: ts.Expression, isDeferred: boolean
  - **Old**: `function validateAndFlattenComponentImports(imports: ResolvedValue, expr: ts.Expression): `
  - **New**: `function validateAndFlattenComponentImports(imports: ResolvedValue, expr: ts.Expression, isDeferred: boolean): `

#### `ImportGenerator`
  - Added members: request
  - Removed members: moduleName, originalSymbol
  - **Old**: `interface ImportGenerator { generateNamespaceImport(moduleName: string): TExpression; generateNamedImport(moduleName: string, originalSymbol: string): NamedImport<TExpression>; }`
  - **New**: `interface ImportGenerator { addImport(request: ImportRequest<TFile>): TExpression; }`

#### `translateStatement`
  - Parameters changed: statement: o.Statement, imports: ImportGenerator<ts.Expression>, options?: TranslatorOptions<ts.Expression> -> contextFile: ts.SourceFile, statement: o.Statement, imports: ImportGenerator<ts.SourceFile, ts.Expression>, options?: TranslatorOptions<ts.Expression>
  - **Old**: `function translateStatement(statement: o.Statement, imports: ImportGenerator<ts.Expression>, options?: TranslatorOptions<ts.Expression>): ts.Statement`
  - **New**: `function translateStatement(contextFile: ts.SourceFile, statement: o.Statement, imports: ImportGenerator<ts.SourceFile, ts.Expression>, options?: TranslatorOptions<ts.Expression>): ts.Statement`

#### `PipeMeta`
  - Added members: isExplicitlyDeferred
  - **Old**: `interface PipeMeta { kind: MetaKind.Pipe; ref: Reference<ClassDeclaration>; name: string; nameExpr: ts.Expression | null; isStandalone: boolean; decorator: ts.Decorator | null; }`
  - **New**: `interface PipeMeta { kind: MetaKind.Pipe; ref: Reference<ClassDeclaration>; name: string; nameExpr: ts.Expression | null; isStandalone: boolean; decorator: ts.Decorator | null; isExplicitlyDeferred: boolean; }`


# API Changes: @angular/core
## Version: 16.2.12 → 17.3.12

### Summary Statistics
- Total exports (old): 267
- Total exports (new): 341
- Added: 77
- Removed: 3
- Modified: 8
- Unchanged: 256

### ✅ Added Exports
- `DeferBlockBehavior`
- `DeferBlockState`
- `MyDir`
- `TestComponent`
- `UserProfileComponent`
- `assertNotInReactiveContext`
- `consumerAfterComputation`
- `consumerBeforeComputation`
- `consumerDestroy`
- `consumerMarkDirty`
- `consumerPollProducersForChange`
- `contentChildren`
- `createSignal`
- `defaultEquals`
- `getActiveConsumer`
- `isInNotificationPhase`
- `isReactive`
- `output`
- `outputFromObservable`
- `outputToObservable`
- `producerAccessed`
- `producerNotifyConsumers`
- `producerUpdateValueVersion`
- `producerUpdatesAllowed`
- `setActiveConsumer`
- `setAlternateWeakRefImpl`
- `setClassMetadataAsync`
- `signalSetFn`
- `viewChildren`
- `ɵdetectChangesInViewIfRequired`
- `ɵgenerateStandaloneInDeclarationsError`
- `ɵgetAsyncClassMetadataFn`
- `ɵgetDeferBlocks`
- `ɵgetEnsureDirtyViewsAreAlwaysReachable`
- `ɵgetOutputDestroyRef`
- `ɵinternalAfterNextRender`
- `ɵisComponentDefPendingResolution`
- `ɵperformanceMarkFeature`
- `ɵprovideZonelessChangeDetection`
- `ɵqueueStateUpdate`
- `ɵreadHydrationInfo`
- `ɵrenderDeferBlockState`
- `ɵrestoreComponentResolutionQueue`
- `ɵsetClassDebugInfo`
- `ɵsetEnsureDirtyViewsAreAlwaysReachable`
- `ɵtriggerResourceLoading`
- `ɵtruncateMiddle`
- `ɵunwrapWritableSignal`
- `ɵwhenStable`
- `ɵwithI18nHydration`
- ... and 27 more

### ❌ Removed Exports (Breaking Changes)
- `ɵdetectChanges`
- `ɵpublishDefaultGlobalUtils`
- `ɵpublishGlobalUtil`

### ⚠️ Modified Exports (Potential Breaking Changes)

#### `ɵɵcontentQuery`
  - Parameters changed: directiveIndex: number, predicate: ProviderToken<unknown> | string[], flags: QueryFlags, read?: any -> directiveIndex: number, predicate: ProviderToken<unknown> | string | string[], flags: QueryFlags, read?: any
  - **Old**: `function ɵɵcontentQuery(directiveIndex: number, predicate: ProviderToken<unknown> | string[], flags: QueryFlags, read?: any): void`
  - **New**: `function ɵɵcontentQuery(directiveIndex: number, predicate: ProviderToken<unknown> | string | string[], flags: QueryFlags, read?: any): void`

#### `ɵɵpipeBind1`
  - Parameters changed: index: number, slotOffset: number, v1: any -> index: number, offset: number, v1: any
  - **Old**: `function ɵɵpipeBind1(index: number, slotOffset: number, v1: any): any`
  - **New**: `function ɵɵpipeBind1(index: number, offset: number, v1: any): any`

#### `ɵɵviewQuery`
  - Parameters changed: predicate: ProviderToken<unknown> | string[], flags: QueryFlags, read?: any -> predicate: ProviderToken<unknown> | string | string[], flags: QueryFlags, read?: any
  - **Old**: `function ɵɵviewQuery(predicate: ProviderToken<unknown> | string[], flags: QueryFlags, read?: any): void`
  - **New**: `function ɵɵviewQuery(predicate: ProviderToken<unknown> | string | string[], flags: QueryFlags, read?: any): void`

#### `ɵɵInputTransformsFeature`
  - Parameters changed: definition: ɵDirectiveDef<unknown> -> definition: ɵDirectiveDef<T>
  - **Old**: `function ɵɵInputTransformsFeature(definition: ɵDirectiveDef<unknown>): void`
  - **New**: `function ɵɵInputTransformsFeature(definition: ɵDirectiveDef<T>): void`

#### `ɵɵdefer`
  - Parameters changed: index: number, deferredDepsFn: DeferredDepsFn | null -> index: number, primaryTmplIndex: number, dependencyResolverFn?: DependencyResolverFn | null, loadingTmplIndex?: number | null, placeholderTmplIndex?: number | null, errorTmplIndex?: number | null, loadingConfigIndex?: number | null, placeholderConfigIndex?: number | null, enableTimerScheduling?: typeof ɵɵdeferEnableTimerScheduling
  - **Old**: `function ɵɵdefer(index: number, deferredDepsFn: DeferredDepsFn | null): void`
  - **New**: `function ɵɵdefer(index: number, primaryTmplIndex: number, dependencyResolverFn?: DependencyResolverFn | null, loadingTmplIndex?: number | null, placeholderTmplIndex?: number | null, errorTmplIndex?: number | null, loadingConfigIndex?: number | null, placeholderConfigIndex?: number | null, enableTimerScheduling?: typeof ɵɵdeferEnableTimerScheduling): void`

#### `toSignal`
  - Parameters changed: source: Observable<T> | Subscribable<T>, options: ToSignalOptions<undefined> & {
    requireSync: true;
} -> source: Observable<T> | Subscribable<T>, options: ToSignalOptions & {
    initialValue: U;
    requireSync?: false;
}
  - Return type changed: Signal<T> -> Signal<T | U>
  - **Old**: `function toSignal(source: Observable<T> | Subscribable<T>, options: ToSignalOptions<undefined> & {
    requireSync: true;
}): Signal<T>`
  - **New**: `function toSignal(source: Observable<T> | Subscribable<T>, options: ToSignalOptions & {
    initialValue: U;
    requireSync?: false;
}): Signal<T | U>`

#### `ɵɵtemplate`
  - Return type changed: void -> typeof ɵɵtemplate
  - **Old**: `function ɵɵtemplate(index: number, templateFn: ComponentTemplate<any> | null, decls: number, vars: number, tagName?: string | null, attrsIndex?: number | null, localRefsIndex?: number | null, localRefExtractor?: LocalRefExtractor): void`
  - **New**: `function ɵɵtemplate(index: number, templateFn: ComponentTemplate<any> | null, decls: number, vars: number, tagName?: string | null, attrsIndex?: number | null, localRefsIndex?: number | null, localRefExtractor?: LocalRefExtractor): typeof ɵɵtemplate`

#### `ɵɵadvance`
  - Parameters changed: delta: number -> delta?: number
  - **Old**: `function ɵɵadvance(delta: number): void`
  - **New**: `function ɵɵadvance(delta?: number): void`


# API Changes: @angular/forms
## Version: 16.2.12 → 17.3.12

### Summary Statistics
- Total exports (old): 61
- Total exports (new): 60
- Added: 0
- Removed: 1
- Modified: 0
- Unchanged: 60

### ❌ Removed Exports (Breaking Changes)
- `RadioControlRegistryModule`


# API Changes: @angular/platform-browser
## Version: 16.2.12 → 17.3.12

### Summary Statistics
- Total exports (old): 14
- Total exports (new): 15
- Added: 2
- Removed: 1
- Modified: 0
- Unchanged: 13

### ✅ Added Exports
- `provideAnimationsAsync`
- `withHttpTransferCacheOptions`

### ❌ Removed Exports (Breaking Changes)
- `withNoDomReuse`


# API Changes: @angular/platform-browser-dynamic
## Version: 16.2.12 → 17.3.12

### Summary Statistics
- Total exports (old): 0
- Total exports (new): 0
- Added: 0
- Removed: 0
- Modified: 0
- Unchanged: 0


# API Changes: @angular/router
## Version: 16.2.12 → 17.3.12

### Summary Statistics
- Total exports (old): 34
- Total exports (new): 34
- Added: 1
- Removed: 1
- Modified: 1
- Unchanged: 32

### ✅ Added Exports
- `withViewTransitions`

### ❌ Removed Exports (Breaking Changes)
- `setupTestingRouter`

### ⚠️ Modified Exports (Potential Breaking Changes)

#### `withHashLocation`
  - Return type changed: RouterConfigurationFeature -> RouterHashLocationFeature
  - **Old**: `function withHashLocation(): RouterConfigurationFeature`
  - **New**: `function withHashLocation(): RouterHashLocationFeature`

