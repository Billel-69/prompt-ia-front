import Keycloak from 'keycloak-js';

export const keycloak = new Keycloak({
  url: 'http://localhost:8100',
  realm: 'prompt-app',
  clientId: 'prompt-frontend'
});
