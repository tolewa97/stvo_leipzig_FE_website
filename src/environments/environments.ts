export const environment = {
  production: false,
  keycloak: {
    url: 'https://YOUR_DOMAIN/auth', // später ersetzen
    realm: 'mc-realm',
    clientId: 'mc-frontend'
  },
  apiBaseUrl: 'http://localhost:3000' // JSON Server für lokale Tests
};
