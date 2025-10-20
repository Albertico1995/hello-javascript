import { factories } from '@strapi/strapi';

export default factories.createCoreRouter('api::trabajador.trabajador', {
  config: {
    find: { policies: ['global::ensure-authenticated'] },
    findOne: { policies: ['global::allow-hr-or-it'] },
    create: { policies: ['global::allow-hr-or-it'] },
    update: { policies: ['global::allow-hr-or-it'] },
    delete: { policies: ['global::allow-hr-or-it'] },
  },
});
