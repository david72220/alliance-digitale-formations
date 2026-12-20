import { traiterContact } from '../src/lib/contact-serveur.mjs';

export default {
  fetch(request) {
    return traiterContact(request);
  },
};
