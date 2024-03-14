/**
 * @license
 * Copyright Akveo. All Rights Reserved.
 * Licensed under the MIT License. See License.txt in the project root for license information.
 */
// The file contents for the current environment will overwrite these during build.
// The build system defaults to the dev environment which uses `environment.ts`, but if you do
// `ng build --env=prod` then `environment.prod.ts` will be used instead.
// The list of which env maps to which file can be found in `.angular-cli.json`.

export const environment = {
  local: true,
  production: false,
  api: {
    url: 'api.sokrates.xyz',
    secure: true,
    // url: 'localhost:3000',
    // secure: false,
  },
  spreadsheets: {
    url: 'http://localhost:3000',
  },
  lmsTeacher: {
    url: 'https://lms-teacher.sokrates.xyz',
  },
  upload: {
    url: 'apps.utils.sokrates.xyz:8001',
    secure: true,
    // url: 'localhost:3000',
    // secure: false,
  },

};
