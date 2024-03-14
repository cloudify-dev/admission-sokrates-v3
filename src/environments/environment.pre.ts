/**
 * @license
 * Copyright Akveo. All Rights Reserved.
 * Licensed under the MIT License. See License.txt in the project root for license information.
 */
export const environment = {
  local: false,
  production: true,
  api: {
    url: 'api.pre.sokrates.co.id',
    secure: true,
  },
  spreadsheets: {
    url: 'https://spreadsheets.sokrates.co.id',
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
