export const environment = {
  local: false,
  production: false,
  api: {
    url: 'api.sokrates.xyz',
    secure: true,
    // url: 'localhost:3000',
    // secure: false,
  },
  spreadsheets: {
    url: 'https://spreadsheets.sokrates.xyz',
  },
  upload: {
    url: 'apps.utils.sokrates.xyz:8001',
    secure: true,

    // url: 'localhost:8000',
    // secure: false,
  },
  notification: {
    onesignal: {
      appId: '70ebfe15-dff0-4a21-b04c-782c8c4d05dc',
      safari_web_id: 'web.onesignal.auto.0860f031-816f-4b4e-9724-08fcd0b320db',
    },
  },
  payportal: {
    url: 'https://payportal.sokrates.xyz',
  },
  export: {
    // url: 'export.sokrates.xyz:4430',
    url: 'export.sokrates.xyz:6969',
    secure: true,
  },
  webSocket: {
    url: 'websocketserverdev.sokrates.co.id:8081/lms',
    secure: true,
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
