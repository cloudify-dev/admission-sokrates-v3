/**
 * @license
 * Copyright Akveo. All Rights Reserved.
 * Licensed under the MIT License. See License.txt in the project root for license information.
 */
export const environment = {
  local: false,
  production: true,
  api: {
    url: 'api.sokrates.co.id',
    secure: true,
  },
  spreadsheets: {
    url: 'https://spreadsheets.sokrates.co.id',
  },
  upload: {
    url: 'apps.utils.sokrates.co.id',
    secure: true,
    // url: 'localhost:3001',
    // secure: false,
  },
  notification: {
    onesignal: {
      appId: '70ebfe15-dff0-4a21-b04c-782c8c4d05dc',
      safari_web_id: 'web.onesignal.auto.0860f031-816f-4b4e-9724-08fcd0b320db',
    },
  },
  payportal: {
    url: 'https://payportal.sokrates.co.id',
  },
  pdf: {
    url: 'export.sokrates.co.id',
    secure: true,
  },
  webSocket: {
    url: 'websocketserver.sokrates.co.id:8000/lms',
    secure: true,
    // url: 'websocket.sokrates.co.id',
    // secure: true
    // url: '4smy4911sj.execute-api.ap-southeast-1.amazonaws.com/prod',
    // secure: true
  },
  system: {
    url: 'system.api.sokrates.co.id',
    secure: true,
  },
  client: {
    url: 'CLIENT_API_URL',
    secure: true,
  },
  webSocket: {
    // url: 'localhost:8081',
    // secure: false,

    url: 'websocketserver.sokrates.co.id',
    secure: true,
    // url: 'p2rjmfud81.execute-api.ap-southeast-1.amazonaws.com/dev',
    // url: 'p2rjmfud81.execute-api.ap-southeast-1.amazonaws.com/dev',
    // secure: true
  },
};
