/*
 * RevoGrid is loaded through this plain JS file on purpose: the package typings use
 * `import { type X }` (TypeScript 4.5+), which this project's TypeScript 4.3 cannot parse.
 * TypeScript reads the hand-written revogrid-loader.d.ts next to this file instead, while
 * webpack bundles this file and the real packages.
 */
import { defineCustomElements } from '@revolist/revogrid/loader';
import SelectColumnType from '@revolist/revogrid-column-select';

let registered = false;

/** Registers <revo-grid> (and its inner elements) once. */
export function registerRevoGrid() {
  if (registered) {
    return;
  }
  registered = true;
  defineCustomElements(window);
}

/** Dropdown column type with search (@revolist/revogrid-column-select). */
export function createSelectColumnType() {
  return new SelectColumnType();
}
