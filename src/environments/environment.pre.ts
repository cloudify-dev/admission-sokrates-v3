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
  upload: {
    url: 'apps.utils.sokrates.xyz:8001',
    secure: true,
    // url: 'localhost:3000',
    // secure: false,
  },
  notification: {
    onesignal: {
      appId: '70ebfe15-dff0-4a21-b04c-782c8c4d05dc',
      safari_web_id: 'web.onesignal.auto.0860f031-816f-4b4e-9724-08fcd0b320db',
    },
  },
  export: {
    url: 'export.sokrates.co.id',
    secure: true,
  },
  webSocket: {
    url: 'websocketserver.sokrates.co.id',
    secure: true,
    // url: 'websocket.sokrates.co.id',
    // secure: true
    // url: '4smy4911sj.execute-api.ap-southeast-1.amazonaws.com/prod',
    // secure: true
  },
  system: {
    url: 'system.api.pre.sokrates.xyz',
    secure: true,
  },
  client: {
    url: 'CLIENT_API_URL',
    secure: true,
  },
  payportal: {
    url: 'https://payportal-pre.sokrates.co.id',
  },
};
  