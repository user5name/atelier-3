// This file is required by karma and loads recursively all the .spec.ts files
import 'zone.js';
import 'zone.js/testing';
import { getTestBed } from '@angular/core/testing';
import {
  BrowserDynamicTestingModule,
  platformBrowserDynamicTesting,
} from '@angular/platform-browser-dynamic/testing';

interface RequireContext {
  keys: () => string[];
  (id: string): unknown;
}

type RequireFn = ((id: string) => unknown) & {
  context?: (path: string, deep?: boolean, filter?: RegExp) => RequireContext;
};

declare const require: RequireFn | undefined;

getTestBed().initTestEnvironment(
  BrowserDynamicTestingModule,
  platformBrowserDynamicTesting()
);

try {
  if (typeof require === 'function' && typeof require.context === 'function') {
    const context = require.context('./', true, /\.spec\.ts$/);
    context.keys().map(context);
  }
} catch {
  // Bundlers without require.context (esbuild) will skip dynamic spec loading.
}
