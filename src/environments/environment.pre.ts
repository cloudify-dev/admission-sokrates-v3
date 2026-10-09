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
    url: 'websocketserver.sokrates.co.id:8000/lms',
    secure: true,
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
  survey: {
    url: 'survey.sokrates.co.id',
    secure: true,

    // url: 'localhost:5000',
    // secure: false,
  },
  support: {
    url: 'https://support.sokrates.co.id',
    src: 'support.sokrates.co.id/assets/widget/sokrates-support-widget.js',
    jwtKey: 'auth.token',
    product: 'admission',
    apiUrl: 'api.sokrates.co.id',
    wsUrl: 'websocketserver.sokrates.co.id:8084/support',
    requiredTask: 'SUPPORT_CHATBOT_ADMISSION',
    secure: true,
  },
};
