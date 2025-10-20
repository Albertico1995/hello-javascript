import { factories } from '@strapi/strapi';

export default factories.createCoreRouter('api::worker.worker', {
  config: {
    create: { policies: ['api::worker.cargo-permissions'] },
    update: { policies: ['api::worker.cargo-permissions'] },
    delete: { policies: ['api::worker.cargo-permissions'] },
    find: { policies: ['api::worker.cargo-permissions'] },
    findOne: { policies: ['api::worker.cargo-permissions'] },
  },
});
