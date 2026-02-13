# API Surface Diff Report (Version: 17.0.0 -> 18.0.0)
 - **Total Diffs:** 11


________________________________________________________


# API Changes: @angular-devkit/build-angular
## Version: 17.3.17 → 18.2.21

### Summary Statistics
- Total exports (old): 328
- Total exports (new): 185
- Added: 22
- Removed: 165
- Modified: 12
- Unchanged: 151

### ✅ Added Exports
- `Inspect`
- `Visitor`
- `convertBrowserOptions`
- `isEsbuildBased`
- `loadTranslations`
- `type ApplicationBuilderOptions`
- `type BrowserBuilderOutput`
- `type DevServerBuilderOptions`
- `type DevServerBuilderOutput`
- `type ExtractI18nBuilderOptions`
- `type KarmaBuilderOptions`
- `type KarmaConfigOptions`
- `type NgPackagrBuilderOptions`
- `type PostcssCliResourcesOptions`
- `type ProtractorBuilderOptions`
- `type RemoveHashPluginOptions`
- `type SSRDevServerBuilderOptions`
- `type SSRDevServerBuilderOutput`
- `type ScriptsWebpackPluginOptions`
- `type ServerBuilderOptions`
- `type ServerBuilderOutput`
- `writeTestFiles`

### ❌ Removed Exports (Breaking Changes)
- `AngularCompilation`
- `AngularCompilerHost`
- `AngularCompilerOptions`
- `AngularHostOptions`
- `AngularMemoryPluginOptions`
- `ApplicationBuilderExtensions`
- `ApplicationBuilderInternalOptions`
- `ApplicationBuilderOptions`
- `ApplicationBuilderOutput`
- `AssetPatternObject`
- `AugmentIndexHtmlOptions`
- `BrowserBuilderOptions`
- `BudgetAsset`
- `BudgetCalculatorResult`
- `BudgetChunk`
- `BudgetStats`
- `BuildOutputAsset`
- `BuildOutputFile`
- `BuildWatcher`
- `BundleContextResult`
- `BundleStats`
- `BundleStatsData`
- `BundleStylesheetOptions`
- `BundlerOptionsFactory`
- `CacheStore`
- `CompilerPluginOptions`
- `CrossOriginValue`
- `CssInlineFontsPluginOptions`
- `DevServerBuilderOptions`
- `DiagnosticModes`
- `DirectoryEntry`
- `ESMInMemoryFileLoaderWorkerData`
- `EmitFileResult`
- `Entrypoint`
- `ExternalResultMetadata`
- `FileInfo`
- `HintMode`
- `I18nInlinerOptions`
- `IndexHtmlGeneratorOptions`
- `IndexHtmlGeneratorProcessOptions`
- `IndexHtmlTransform`
- `IndexHtmlTransformResult`
- `InitRequest`
- `InitialFileRecord`
- `InlineCriticalCssProcessOptions`
- `InlineCriticalCssProcessorOptions`
- `InlineFontsOptions`
- `JavaScriptTransformerOptions`
- `KarmaBuilderOptions`
- `LoadOutputFileFunctionType`
- ... and 115 more

### ⚠️ Modified Exports (Potential Breaking Changes)

#### `logBuilderStatusWarnings`
  - Parameters changed: options: BrowserBuilderOptions, { logger }: BuilderContext -> options: WtrBuilderOptions, ctx: BuilderContext
  - **Old**: `function logBuilderStatusWarnings(options: BrowserBuilderOptions, { logger }: BuilderContext): void`
  - **New**: `function logBuilderStatusWarnings(options: WtrBuilderOptions, ctx: BuilderContext): void`

#### `normalizeAssetPatterns`
  - Return type changed: AssetPatternClass[] -> (AssetPatternClass &
  - **Old**: `function normalizeAssetPatterns(assetPatterns: AssetPattern[], workspaceRoot: string, projectRoot: string, projectSourceRoot: string | undefined): AssetPatternClass[]`
  - **New**: `function normalizeAssetPatterns(assetPatterns: AssetPattern[], workspaceRoot: string, projectRoot: string, projectSourceRoot: string | undefined): (AssetPatternClass &`

#### `deleteOutputDir`
  - Type changed from 'function' to 'export'
  - Signature modified
  - **Old**: `function deleteOutputDir(root: string, outputPath: string, emptyOnlyDirectories?: string[]): Promise<void>`
  - **New**: `export {deleteOutputDir}`

#### `buildApplication`
  - Type changed from 'function' to 'export'
  - Signature modified
  - **Old**: `function buildApplication(options: ApplicationBuilderOptions, context: BuilderContext, extensions?: ApplicationBuilderExtensions): AsyncIterable<ApplicationBuilderOutput>`
  - **New**: `export {buildApplication}`

#### `I18nOptions`
  - Type changed from 'interface' to 'export'
  - Signature modified
  - **Old**: `interface I18nOptions { inlineLocales: Set<string>; sourceLocale: string; locales: Record<string, LocaleDescription>; flatOutput?: boolean; readonly shouldInline: boolean; hasDefinedSourceLocale?: boolean; }`
  - **New**: `export {I18nOptions}`

#### `normalizeCacheOptions`
  - Parameters changed: metadata: json.JsonObject, worspaceRoot: string -> projectMetadata: unknown, worspaceRoot: string
  - **Old**: `function normalizeCacheOptions(metadata: json.JsonObject, worspaceRoot: string): NormalizedCachedOptions`
  - **New**: `function normalizeCacheOptions(projectMetadata: unknown, worspaceRoot: string): NormalizedCachedOptions`

#### `RemoveHashPluginOptions`
  - Type changed from 'export' to 'interface'
  - Signature modified
  - **Old**: `export {RemoveHashPluginOptions}`
  - **New**: `interface RemoveHashPluginOptions { chunkNames: string[]; hashFormat: HashFormat; }`

#### `DevServerBuilderOutput`
  - Type changed from 'export' to 'type'
  - Signature modified
  - **Old**: `export {DevServerBuilderOutput}`
  - **New**: `type DevServerBuilderOutput = DevServerBuildOutput & { baseUrl: string`

#### `generateWebpackConfig`
  - Parameters changed: workspaceRoot: string, projectRoot: string, sourceRoot: string | undefined, projectName: string, options: NormalizedBrowserBuilderSchema, webpackPartialGenerator: WebpackPartialGenerator, logger: logging.LoggerApi, extraBuildOptions: Partial<NormalizedBrowserBuilderSchema> -> workspaceRoot: string, projectRoot: string, sourceRoot: string | undefined, projectName: string, options: NormalizedBrowserBuilderSchema, webpackPartialGenerator: WebpackPartialGenerator, logger: BuilderContext['logger'], extraBuildOptions: Partial<NormalizedBrowserBuilderSchema>
  - **Old**: `function generateWebpackConfig(workspaceRoot: string, projectRoot: string, sourceRoot: string | undefined, projectName: string, options: NormalizedBrowserBuilderSchema, webpackPartialGenerator: WebpackPartialGenerator, logger: logging.LoggerApi, extraBuildOptions: Partial<NormalizedBrowserBuilderSchema>): Promise<Configuration>`
  - **New**: `function generateWebpackConfig(workspaceRoot: string, projectRoot: string, sourceRoot: string | undefined, projectName: string, options: NormalizedBrowserBuilderSchema, webpackPartialGenerator: WebpackPartialGenerator, logger: BuilderContext['logger'], extraBuildOptions: Partial<NormalizedBrowserBuilderSchema>): Promise<Configuration>`

#### `loadProxyConfiguration`
  - Type changed from 'function' to 'export'
  - Signature modified
  - **Old**: `function loadProxyConfiguration(root: string, proxyConfig: string | undefined, normalize?: boolean): Promise<any>`
  - **New**: `export {loadProxyConfiguration}`

#### `buildEsbuildBrowser`
  - Return type changed: AsyncIterable<BuilderOutput & -> AsyncIterable<BuilderOutput>
  - **Old**: `function buildEsbuildBrowser(userOptions: BrowserBuilderOptions, context: BuilderContext, infrastructureSettings?: {
    write?: boolean;
}, plugins?: Plugin[]): AsyncIterable<BuilderOutput &`
  - **New**: `function buildEsbuildBrowser(userOptions: BrowserBuilderOptions, context: BuilderContext, infrastructureSettings?: {
    write?: boolean;
}, plugins?: Plugin[]): AsyncIterable<BuilderOutput>`

#### `PostcssCliResourcesOptions`
  - Type changed from 'export' to 'interface'
  - Signature modified
  - **Old**: `export {PostcssCliResourcesOptions}`
  - **New**: `interface PostcssCliResourcesOptions { baseHref?: string; deployUrl?: string; resourcesOutputPath?: string; rebaseRootRelative?: boolean; /** CSS is extracted to a `.css` or is embedded in a `.js` file. */ extracted?: boolean; filename: (r... }`


# API Changes: @angular/animations
## Version: 17.3.12 → 18.2.14

### Summary Statistics
- Total exports (old): 22
- Total exports (new): 22
- Added: 0
- Removed: 0
- Modified: 1
- Unchanged: 21

### ⚠️ Modified Exports (Potential Breaking Changes)

#### `ɵcreateEngine`
  - Parameters changed: type: 'animations' | 'noop', doc: Document, scheduler: ɵChangeDetectionScheduler | null -> type: 'animations' | 'noop', doc: Document
  - **Old**: `function ɵcreateEngine(type: 'animations' | 'noop', doc: Document, scheduler: ɵChangeDetectionScheduler | null): ɵAnimationEngine`
  - **New**: `function ɵcreateEngine(type: 'animations' | 'noop', doc: Document): ɵAnimationEngine`


# API Changes: @angular/cli
## Version: 17.3.17 → 18.2.21

### Summary Statistics
- Total exports (old): 95
- Total exports (new): 95
- Added: 2
- Removed: 2
- Modified: 4
- Unchanged: 89

### ✅ Added Exports
- `figures`
- `supportColor`

### ❌ Removed Exports (Breaking Changes)
- `memoize`
- `removeColor`

### ⚠️ Modified Exports (Potential Breaking Changes)

#### `isTTY`
  - Parameters changed:  -> stream?: NodeJS.WriteStream
  - **Old**: `function isTTY(): boolean`
  - **New**: `function isTTY(stream?: NodeJS.WriteStream): boolean`

#### `askChoices`
  - Parameters changed: message: string, choices: CheckboxChoiceOptions[], noTTYResponse: string[] | null -> message: string, choices: {
    name: string;
    value: string;
}[], noTTYResponse: string[] | null
  - **Old**: `function askChoices(message: string, choices: CheckboxChoiceOptions[], noTTYResponse: string[] | null): Promise<string[] | null>`
  - **New**: `function askChoices(message: string, choices: {
    name: string;
    value: string;
}[], noTTYResponse: string[] | null): Promise<string[] | null>`

#### `askQuestion`
  - Parameters changed: message: string, choices: ListChoiceOptions[], defaultResponseIndex: number, noTTYResponse: null | string -> message: string, choices: {
    name: string;
    value: string | null;
}[], defaultResponseIndex: number, noTTYResponse: null | string
  - **Old**: `function askQuestion(message: string, choices: ListChoiceOptions[], defaultResponseIndex: number, noTTYResponse: null | string): Promise<string | null>`
  - **New**: `function askQuestion(message: string, choices: {
    name: string;
    value: string | null;
}[], defaultResponseIndex: number, noTTYResponse: null | string): Promise<string | null>`

#### `CommandNames`
  - Signature modified
  - **Old**: `type CommandNames = 'add' | 'analytics' | 'build' | 'cache' | 'completion' | 'config' | 'deploy' | 'doc' | 'e2e' | 'extract-i18n' | 'generate' | 'lint' | 'make-this-awesome' | 'new' | 'run' | 'serve' | 'test' | 'update' ...`
  - **New**: `type CommandNames = 'add' | 'analytics' | 'build' | 'cache' | 'completion' | 'config' | 'deploy' | 'e2e' | 'extract-i18n' | 'generate' | 'lint' | 'make-this-awesome' | 'new' | 'run' | 'serve' | 'test' | 'update' | 'versi...`


# API Changes: @angular/common
## Version: 17.3.12 → 18.2.14

### Summary Statistics
- Total exports (old): 88
- Total exports (new): 86
- Added: 0
- Removed: 2
- Modified: 0
- Unchanged: 86

### ❌ Removed Exports (Breaking Changes)
- `isPlatformWorkerApp`
- `isPlatformWorkerUi`


# API Changes: @angular/compiler
## Version: 17.3.12 → 18.2.14

### Summary Statistics
- Total exports (old): 210
- Total exports (new): 214
- Added: 5
- Removed: 1
- Modified: 3
- Unchanged: 206

### ✅ Added Exports
- `LetDeclaration`
- `compileComponentDeclareClassMetadata`
- `compileDeferResolverFunction`
- `compileOpaqueAsyncClassMetadata`
- `findMatchingDirectivesAndPipes`

### ❌ Removed Exports (Breaking Changes)
- `ForLoopBlockContext`

### ⚠️ Modified Exports (Potential Breaking Changes)

#### `compileClassMetadata`
  - Return type changed: outputAst.Expression -> outputAst.InvokeFunctionExpr
  - **Old**: `function compileClassMetadata(metadata: R3ClassMetadata): outputAst.Expression`
  - **New**: `function compileClassMetadata(metadata: R3ClassMetadata): outputAst.InvokeFunctionExpr`

#### `compileComponentClassMetadata`
  - Parameters changed: metadata: R3ClassMetadata, deferrableTypes: Map<string, {
    importPath: string;
    isDefaultImport: boolean;
}> | null -> metadata: R3ClassMetadata, dependencies: R3DeferPerComponentDependency[] | null
  - **Old**: `function compileComponentClassMetadata(metadata: R3ClassMetadata, deferrableTypes: Map<string, {
    importPath: string;
    isDefaultImport: boolean;
}> | null): outputAst.Expression`
  - **New**: `function compileComponentClassMetadata(metadata: R3ClassMetadata, dependencies: R3DeferPerComponentDependency[] | null): outputAst.Expression`

#### `makeBindingParser`
  - Parameters changed: interpolationConfig?: InterpolationConfig -> interpolationConfig?: InterpolationConfig, allowInvalidAssignmentEvents?: boolean
  - **Old**: `function makeBindingParser(interpolationConfig?: InterpolationConfig): BindingParser`
  - **New**: `function makeBindingParser(interpolationConfig?: InterpolationConfig, allowInvalidAssignmentEvents?: boolean): BindingParser`


# API Changes: @angular/compiler-cli
## Version: 17.3.12 → 18.2.14

### Summary Statistics
- Total exports (old): 740
- Total exports (new): 760
- Added: 21
- Removed: 1
- Modified: 16
- Unchanged: 723

### ✅ Added Exports
- `DeferredComponentDependency`
- `DocEntryWithSourceInfo`
- `EntryCollection`
- `FunctionDefinitionEntry`
- `FunctionSignatureMetadata`
- `INPUT_INITIALIZER_FN`
- `JitDeclarationRegistry`
- `LetDeclarationCompletion`
- `LetDeclarationIdentifier`
- `LetDeclarationSymbol`
- `MODEL_INITIALIZER_FN`
- `OUTPUT_INITIALIZER_FNS`
- `QUERY_INITIALIZER_FNS`
- `SourceEntry`
- `SourceFileValidator`
- `SourceFileValidatorRule`
- `extractCallSignatures`
- `findImplementationOfFunction`
- `getImportedSymbols`
- `getTemplateDiagnostics`
- `isDocEntryWithSourceInfo`

### ❌ Removed Exports (Breaking Changes)
- `FunctionWithOverloads`

### ⚠️ Modified Exports (Potential Breaking Changes)

#### `ExtractTemplateOptions`
  - Added members: enableLetSyntax, preserveSignificantWhitespace
  - **Old**: `interface ExtractTemplateOptions { usePoisonedData: boolean; enableI18nLegacyMessageIdFormat: boolean; i18nNormalizeLineEndingsInICUs: boolean; enableBlockSyntax: boolean; }`
  - **New**: `interface ExtractTemplateOptions { usePoisonedData: boolean; enableI18nLegacyMessageIdFormat: boolean; i18nNormalizeLineEndingsInICUs: boolean; enableBlockSyntax: boolean; enableLetSyntax: boolean; preserveSignificantWhitespace?: boole... }`

#### `createProgram`
  - Parameters changed: { rootNames, options, host, oldProgram }: {
    rootNames: ReadonlyArray<string>;
    options: CompilerOptions;
    host: CompilerHost;
    oldProgram?: Program;
} -> { rootNames, options, host, oldProgram, }: {
    rootNames: ReadonlyArray<string>;
    options: CompilerOptions;
    host: CompilerHost;
    oldProgram?: Program;
}
  - **Old**: `function createProgram({ rootNames, options, host, oldProgram }: {
    rootNames: ReadonlyArray<string>;
    options: CompilerOptions;
    host: CompilerHost;
    oldProgram?: Program;
}): Program`
  - **New**: `function createProgram({ rootNames, options, host, oldProgram, }: {
    rootNames: ReadonlyArray<string>;
    options: CompilerOptions;
    host: CompilerHost;
    oldProgram?: Program;
}): Program`

#### `angularJitApplicationTransform`
  - Type changed from 'function' to 'export'
  - Signature modified
  - **Old**: `function angularJitApplicationTransform(program: ts.Program, isCore?: boolean): ts.TransformerFactory<ts.SourceFile>`
  - **New**: `export {angularJitApplicationTransform}`

#### `ComponentMetadataResolvedFields`
  - Signature modified
  - **Old**: `type ComponentMetadataResolvedFields = SubsetOfKeys<R3ComponentMetadata<R3TemplateDependencyMetadata>, 'declarations' | 'declarationListEmitMode' | 'deferBlocks' | 'deferrableDeclToImportDecl' | 'deferrableTypes' | 'deferBlockDepsEmitMode'...`
  - **New**: `type ComponentMetadataResolvedFields = SubsetOfKeys<R3ComponentMetadata<R3TemplateDependencyMetadata>, 'declarations' | 'declarationListEmitMode' | 'defer'>`

#### `Completion`
  - Signature modified
  - **Old**: `type Completion = ReferenceCompletion | VariableCompletion`
  - **New**: `type Completion = ReferenceCompletion | VariableCompletion | LetDeclarationCompletion`

#### `TopLevelIdentifier`
  - Signature modified
  - **Old**: `type TopLevelIdentifier = PropertyIdentifier | ElementIdentifier | TemplateNodeIdentifier | ReferenceIdentifier | VariableIdentifier | MethodIdentifier`
  - **New**: `type TopLevelIdentifier = PropertyIdentifier | ElementIdentifier | TemplateNodeIdentifier | ReferenceIdentifier | VariableIdentifier | MethodIdentifier | LetDeclarationIdentifier`

#### `extractDirectiveMetadata`
  - Parameters changed: clazz: ClassDeclaration, decorator: Readonly<Decorator>, reflector: ReflectionHost, importTracker: ImportedSymbolsTracker, evaluator: PartialEvaluator, refEmitter: ReferenceEmitter, referencesRegistry: ReferencesRegistry, isCore: boolean, annotateForClosureCompiler: boolean, compilationMode: CompilationMode, defaultSelector: string | null, useTemplatePipeline: boolean -> clazz: ClassDeclaration, decorator: Readonly<Decorator>, reflector: ReflectionHost, importTracker: ImportedSymbolsTracker, evaluator: PartialEvaluator, refEmitter: ReferenceEmitter, referencesRegistry: ReferencesRegistry, isCore: boolean, annotateForClosureCompiler: boolean, compilationMode: CompilationMode, defaultSelector: string | null
  - **Old**: `function extractDirectiveMetadata(clazz: ClassDeclaration, decorator: Readonly<Decorator>, reflector: ReflectionHost, importTracker: ImportedSymbolsTracker, evaluator: PartialEvaluator, refEmitter: ReferenceEmitter, referencesRegistry: ReferencesRegistry, isCore: boolean, annotateForClosureCompiler: boolean, compilationMode: CompilationMode, defaultSelector: string | null, useTemplatePipeline: boolean): `
  - **New**: `function extractDirectiveMetadata(clazz: ClassDeclaration, decorator: Readonly<Decorator>, reflector: ReflectionHost, importTracker: ImportedSymbolsTracker, evaluator: PartialEvaluator, refEmitter: ReferenceEmitter, referencesRegistry: ReferencesRegistry, isCore: boolean, annotateForClosureCompiler: boolean, compilationMode: CompilationMode, defaultSelector: string | null): `

#### `tsCreateVariable`
  - Parameters changed: id: ts.Identifier, initializer: ts.Expression -> id: ts.Identifier, initializer: ts.Expression, flags?: ts.NodeFlags | null
  - **Old**: `function tsCreateVariable(id: ts.Identifier, initializer: ts.Expression): ts.VariableStatement`
  - **New**: `function tsCreateVariable(id: ts.Identifier, initializer: ts.Expression, flags?: ts.NodeFlags | null): ts.VariableStatement`

#### `isAngularCore`
  - Return type changed: decorator is (Decorator & -> decorator is Decorator &
  - **Old**: `function isAngularCore(decorator: Decorator): decorator is (Decorator &`
  - **New**: `function isAngularCore(decorator: Decorator): decorator is Decorator &`

#### `getInitializerApiJitTransform`
  - Type changed from 'function' to 'export'
  - Signature modified
  - **Old**: `function getInitializerApiJitTransform(host: ReflectionHost, importTracker: ImportedSymbolsTracker, isCore: boolean): ts.TransformerFactory<ts.SourceFile>`
  - **New**: `export {getInitializerApiJitTransform}`

#### `createCompilerHost`
  - Parameters changed: { options, tsHost }: {
    options: CompilerOptions;
    tsHost?: ts.CompilerHost;
} -> { options, tsHost, }: {
    options: CompilerOptions;
    tsHost?: ts.CompilerHost;
}
  - **Old**: `function createCompilerHost({ options, tsHost }: {
    options: CompilerOptions;
    tsHost?: ts.CompilerHost;
}): CompilerHost`
  - **New**: `function createCompilerHost({ options, tsHost, }: {
    options: CompilerOptions;
    tsHost?: ts.CompilerHost;
}): CompilerHost`

#### `ComponentResolutionData`
  - Type changed from 'type' to 'interface'
  - Signature modified
  - **Old**: `type ComponentResolutionData = Pick<R3ComponentMetadata<R3TemplateDependencyMetadata>, ComponentMetadataResolvedFields>`
  - **New**: `interface ComponentResolutionData { declarations: R3TemplateDependencyMetadata[]; declarationListEmitMode: DeclarationListEmitMode; /** * Map of all types that can be defer loaded (ts.ClassDeclaration) -> * corresponding import declarat... }`

#### `TypeAliasEntry`
  - Type changed from 'type' to 'interface'
  - Signature modified
  - **Old**: `type TypeAliasEntry = ConstantEntry`
  - **New**: `interface TypeAliasEntry { generics: GenericEntry[]; }`

#### `Symbol`
  - Signature modified
  - **Old**: `type Symbol = InputBindingSymbol | OutputBindingSymbol | ElementSymbol | ReferenceSymbol | VariableSymbol | ExpressionSymbol | DirectiveSymbol | TemplateSymbol | DomBindingSymbol | PipeSymbol`
  - **New**: `type Symbol = InputBindingSymbol | OutputBindingSymbol | ElementSymbol | ReferenceSymbol | VariableSymbol | ExpressionSymbol | DirectiveSymbol | TemplateSymbol | DomBindingSymbol | PipeSymbol | LetDeclarationSymbol`

#### `ClassEntry`
  - Added members: extends, implements
  - **Old**: `interface ClassEntry { isAbstract: boolean; members: MemberEntry[]; generics: GenericEntry[]; }`
  - **New**: `interface ClassEntry { isAbstract: boolean; members: MemberEntry[]; extends?: string; generics: GenericEntry[]; implements: string[]; }`

#### `FunctionEntry`
  - Type changed from 'interface' to 'type'
  - Signature modified
  - **Old**: `interface FunctionEntry { params: ParameterEntry[]; returnType: string; generics: GenericEntry[]; isNewType: boolean; }`
  - **New**: `type FunctionEntry = FunctionDefinitionEntry & DocEntry & { implementation: FunctionSignatureMetadata`


# API Changes: @angular/core
## Version: 17.3.12 → 18.2.14

### Summary Statistics
- Total exports (old): 341
- Total exports (new): 378
- Added: 44
- Removed: 7
- Modified: 9
- Unchanged: 325

### ✅ Added Exports
- `ActionInfo`
- `EventInfo`
- `EventInfoWrapper`
- `bootstrapAppScopedEarlyEventContract`
- `clearAppScopedEarlyEventContract`
- `cloneEventInfo`
- `createEventInfo`
- `createEventInfoFromParameters`
- `getA11yClickKey`
- `getAction`
- `getActionCache`
- `getActionElement`
- `getActionName`
- `getAppScopedQueuedEventInfos`
- `getContainer`
- `getEvent`
- `getEventType`
- `getIsReplay`
- `getResolved`
- `getTargetElement`
- `getTimestamp`
- `producerIncrementEpoch`
- `provideExperimentalCheckNoChangesForDebug`
- `provideExperimentalZonelessChangeDetection`
- `registerDispatcher`
- `removeAllAppScopedEventListeners`
- `runPostSignalSetFn`
- `setA11yClickKey`
- `setAction`
- `setContainer`
- `setEvent`
- `setEventType`
- `setIsReplay`
- `setResolved`
- `setTargetElement`
- `setTimestamp`
- `unsetAction`
- `ɵSIGNAL`
- `ɵwithEventReplay`
- `ɵwithI18nSupport`
- `ɵɵdeclareLet`
- `ɵɵi18nPostprocess`
- `ɵɵreadContextLet`
- `ɵɵstoreLet`

### ❌ Removed Exports (Breaking Changes)
- `async`
- `ɵgetEnsureDirtyViewsAreAlwaysReachable`
- `ɵinternalAfterNextRender`
- `ɵprovideZonelessChangeDetection`
- `ɵqueueStateUpdate`
- `ɵsetEnsureDirtyViewsAreAlwaysReachable`
- `ɵwithI18nHydration`

### ⚠️ Modified Exports (Potential Breaking Changes)

#### `ɵɵdefineDirective`
  - Return type changed: Mutable<ɵDirectiveDef<any>, keyof ɵDirectiveDef<any>> -> ɵDirectiveDef<any>
  - **Old**: `function ɵɵdefineDirective(directiveDefinition: DirectiveDefinition<T>): Mutable<ɵDirectiveDef<any>, keyof ɵDirectiveDef<any>>`
  - **New**: `function ɵɵdefineDirective(directiveDefinition: DirectiveDefinition<T>): ɵDirectiveDef<any>`

#### `fakeAsync`
  - Parameters changed: fn: Function -> fn: Function, options?: {
    flush?: boolean;
}
  - **Old**: `function fakeAsync(fn: Function): (...args: any[]) => any`
  - **New**: `function fakeAsync(fn: Function, options?: {
    flush?: boolean;
}): (...args: any[]) => any`

#### `ɵannotateForHydration`
  - Return type changed: void -> 
  - **Old**: `function ɵannotateForHydration(appRef: ApplicationRef, doc: Document): void`
  - **New**: `function ɵannotateForHydration(appRef: ApplicationRef, doc: Document): `

#### `ɵdetectChangesInViewIfRequired`
  - Parameters changed: lView: LView, isFirstPass: boolean, notifyErrorHandler: boolean -> lView: LView, notifyErrorHandler: boolean, isFirstPass: boolean, zonelessEnabled: boolean
  - **Old**: `function ɵdetectChangesInViewIfRequired(lView: LView, isFirstPass: boolean, notifyErrorHandler: boolean): void`
  - **New**: `function ɵdetectChangesInViewIfRequired(lView: LView, notifyErrorHandler: boolean, isFirstPass: boolean, zonelessEnabled: boolean): void`

#### `toSignal`
  - Parameters changed: source: Observable<T> | Subscribable<T>, options: ToSignalOptions & {
    initialValue: U;
    requireSync?: false;
} -> source: Observable<T> | Subscribable<T>, options: NoInfer<ToSignalOptions<T | U>> & {
    initialValue: U;
    requireSync?: false;
}
  - **Old**: `function toSignal(source: Observable<T> | Subscribable<T>, options: ToSignalOptions & {
    initialValue: U;
    requireSync?: false;
}): Signal<T | U>`
  - **New**: `function toSignal(source: Observable<T> | Subscribable<T>, options: NoInfer<ToSignalOptions<T | U>> & {
    initialValue: U;
    requireSync?: false;
}): Signal<T | U>`

#### `ɵɵconditional`
  - Parameters changed: containerIndex: number, matchingTemplateIndex: number, value?: T -> matchingTemplateIndex: number, contextValue?: T
  - **Old**: `function ɵɵconditional(containerIndex: number, matchingTemplateIndex: number, value?: T): void`
  - **New**: `function ɵɵconditional(matchingTemplateIndex: number, contextValue?: T): void`

#### `ɵɵprojection`
  - Parameters changed: nodeIndex: number, selectorIndex?: number, attrs?: TAttributes -> nodeIndex: number, selectorIndex?: number, attrs?: TAttributes, fallbackTemplateFn?: ComponentTemplate<unknown>, fallbackDecls?: number, fallbackVars?: number
  - **Old**: `function ɵɵprojection(nodeIndex: number, selectorIndex?: number, attrs?: TAttributes): void`
  - **New**: `function ɵɵprojection(nodeIndex: number, selectorIndex?: number, attrs?: TAttributes, fallbackTemplateFn?: ComponentTemplate<unknown>, fallbackDecls?: number, fallbackVars?: number): void`

#### `ɵinternalCreateApplication`
  - Parameters changed: config: {
    rootComponent?: Type<unknown>;
    appProviders?: Array<Provider | EnvironmentProviders>;
    platformProviders?: Provider[];
} -> config: {
    rootComponent?: Type<unknown>;
    appProviders?: Array<Provider | EnvironmentProviders>;
    platformProviders?: Provider[];
    platformRef?: PlatformRef;
}
  - **Old**: `function ɵinternalCreateApplication(config: {
    rootComponent?: Type<unknown>;
    appProviders?: Array<Provider | EnvironmentProviders>;
    platformProviders?: Provider[];
}): Promise<ApplicationRef>`
  - **New**: `function ɵinternalCreateApplication(config: {
    rootComponent?: Type<unknown>;
    appProviders?: Array<Provider | EnvironmentProviders>;
    platformProviders?: Provider[];
    platformRef?: PlatformRef;
}): Promise<ApplicationRef>`

#### `ɵɵdefineComponent`
  - Return type changed: Mutable<ɵComponentDef<any>, keyof ɵComponentDef<any>> -> ɵComponentDef<any>
  - **Old**: `function ɵɵdefineComponent(componentDefinition: ComponentDefinition<T>): Mutable<ɵComponentDef<any>, keyof ɵComponentDef<any>>`
  - **New**: `function ɵɵdefineComponent(componentDefinition: ComponentDefinition<T>): ɵComponentDef<any>`


# API Changes: @angular/forms
## Version: 17.3.12 → 18.2.14

### Summary Statistics
- Total exports (old): 60
- Total exports (new): 60
- Added: 0
- Removed: 0
- Modified: 0
- Unchanged: 60


# API Changes: @angular/platform-browser
## Version: 17.3.12 → 18.2.14

### Summary Statistics
- Total exports (old): 15
- Total exports (new): 17
- Added: 2
- Removed: 0
- Modified: 1
- Unchanged: 14

### ✅ Added Exports
- `withEventReplay`
- `withI18nSupport`

### ⚠️ Modified Exports (Potential Breaking Changes)

#### `bootstrapApplication`
  - Parameters changed: rootComponent: Type<unknown>, options?: ApplicationConfig -> rootComponent: Type<unknown>, options?: ApplicationConfig, context?: BootstrapContext
  - **Old**: `function bootstrapApplication(rootComponent: Type<unknown>, options?: ApplicationConfig): Promise<ApplicationRef>`
  - **New**: `function bootstrapApplication(rootComponent: Type<unknown>, options?: ApplicationConfig, context?: BootstrapContext): Promise<ApplicationRef>`


# API Changes: @angular/platform-browser-dynamic
## Version: 17.3.12 → 18.2.14

### Summary Statistics
- Total exports (old): 0
- Total exports (new): 0
- Added: 0
- Removed: 0
- Modified: 0
- Unchanged: 0


# API Changes: @angular/router
## Version: 17.3.12 → 18.2.14

### Summary Statistics
- Total exports (old): 34
- Total exports (new): 38
- Added: 4
- Removed: 0
- Modified: 5
- Unchanged: 29

### ✅ Added Exports
- `HeroDetailComponent`
- `HeroService`
- `heroResolver`
- `standardizeConfig`

### ⚠️ Modified Exports (Potential Breaking Changes)

#### `mapToCanActivate`
  - Parameters changed: providers: Array<Type<{
    canActivate: CanActivateFn;
}>> -> providers: Array<Type<CanActivate>>
  - **Old**: `function mapToCanActivate(providers: Array<Type<{
    canActivate: CanActivateFn;
}>>): CanActivateFn[]`
  - **New**: `function mapToCanActivate(providers: Array<Type<CanActivate>>): CanActivateFn[]`

#### `mapToCanMatch`
  - Parameters changed: providers: Array<Type<{
    canMatch: CanMatchFn;
}>> -> providers: Array<Type<CanMatch>>
  - **Old**: `function mapToCanMatch(providers: Array<Type<{
    canMatch: CanMatchFn;
}>>): CanMatchFn[]`
  - **New**: `function mapToCanMatch(providers: Array<Type<CanMatch>>): CanMatchFn[]`

#### `mapToResolve`
  - Parameters changed: provider: Type<{
    resolve: ResolveFn<T>;
}> -> provider: Type<Resolve<T>>
  - **Old**: `function mapToResolve(provider: Type<{
    resolve: ResolveFn<T>;
}>): ResolveFn<T>`
  - **New**: `function mapToResolve(provider: Type<Resolve<T>>): ResolveFn<T>`

#### `mapToCanActivateChild`
  - Parameters changed: providers: Array<Type<{
    canActivateChild: CanActivateChildFn;
}>> -> providers: Array<Type<CanActivateChild>>
  - **Old**: `function mapToCanActivateChild(providers: Array<Type<{
    canActivateChild: CanActivateChildFn;
}>>): CanActivateChildFn[]`
  - **New**: `function mapToCanActivateChild(providers: Array<Type<CanActivateChild>>): CanActivateChildFn[]`

#### `mapToCanDeactivate`
  - Parameters changed: providers: Array<Type<{
    canDeactivate: CanDeactivateFn<T>;
}>> -> providers: Array<Type<CanDeactivate<T>>>
  - **Old**: `function mapToCanDeactivate(providers: Array<Type<{
    canDeactivate: CanDeactivateFn<T>;
}>>): CanDeactivateFn<T>[]`
  - **New**: `function mapToCanDeactivate(providers: Array<Type<CanDeactivate<T>>>): CanDeactivateFn<T>[]`

