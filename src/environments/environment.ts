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
  /** Local-only dummy login (ignored when local=false). */
  dummyAuth: {
    username: 'admin',
    password: 'admin',
    token: 'dummy-local-token',
    tenantUuid: '00000000-0000-0000-0000-000000000001',
    tenantName: 'Local Dummy School',
  },
  api: {
    // url: 'api.sokrates.xyz',
    // secure: true,
    url: 'localhost:3000',
    secure: false,
  },
  spreadsheets: {
    url: 'http://localhost:3000',
  },
  upload: {
    url: 'apps.utils.sokrates.xyz:8001',
    secure: true,

    // url: 'localhost:8000',
    // secure: false,
  },
  notification: {
    onesignal: {
      appId: 'fa7c78c7-1af1-4b43-a84a-413d8c78a6a0',
      safari_web_id: 'web.onesignal.auto.1a1cd43f-104c-4ac2-b069-e07775f1eeb9',
    },
  },
  payportal: {
    url: 'http://localhost:4300',
    // url: 'https://payportal.sokrates.xyz',
  },
  export: {
    // url: 'export.sokrates.xyz:4430',
    url: 'export.sokrates.xyz:6969',
    secure: true,
  },
  webSocket: {
    url: 'websocketserverdev.sokrates.co.id:8081/lms',
    secure: true,

    // url: 'localhost:8081/lms',
    // secure: false,
    // url: 'p2rjmfud81.execute-api.ap-southeast-1.amazonaws.com/dev',
    // url: 'p2rjmfud81.execute-api.ap-southeast-1.amazonaws.com/dev',
    // secure: true
  },
  system: {
    url: 'system.api.sokrates.xyz',
    secure: true,
  },
  client: {
    url: 'CLIENT_API_URL',
    secure: false,
  },
  survey: {
    url: 'survey.sokrates.xyz',
    secure: true,

    // url: 'localhost:5000',
    // secure: false,
  },
  support: {
    url: 'https://support.sokrates.xyz',
    src: 'support.sokrates.xyz/assets/widget/sokrates-support-widget.js',
    jwtKey: 'auth.token',
    product: 'admission',
    apiUrl: 'api.sokrates.xyz',
    wsUrl: 'websocketserverdev.sokrates.co.id:8085/support',
    requiredTask: 'SUPPORT_CHATBOT_ADMISSION',
    secure: true,
  },
};
