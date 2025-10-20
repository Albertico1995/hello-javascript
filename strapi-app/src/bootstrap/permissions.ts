import type { Core } from '@strapi/strapi';

export default async function setupPermissions({ strapi }: { strapi: Core.Strapi }) {
  const up = strapi.plugin('users-permissions');
  if (!up) return;

  // Ensure default roles exist
  let authenticated = await strapi.db
    .query('plugin::users-permissions.role')
    .findOne({ where: { type: 'authenticated' } });

  if (!authenticated) {
    await up.service('users-permissions').initialize();
    authenticated = await strapi.db
      .query('plugin::users-permissions.role')
      .findOne({ where: { type: 'authenticated' } });
  }

  if (!authenticated) return;

  async function allowAction(action: string) {
    const exists = await strapi.db
      .query('plugin::users-permissions.permission')
      .findOne({ where: { action, role: { id: authenticated!.id } } });

    if (!exists) {
      await strapi.db
        .query('plugin::users-permissions.permission')
        .create({ data: { action, role: authenticated!.id } });
    }
  }

  const actions = [
    'api::worker.worker.find',
    'api::worker.worker.findOne',
    'api::worker.worker.create',
    'api::worker.worker.update',
    'api::worker.worker.delete',
    // custom register endpoint
    'api::worker.register.register',
  ];

  for (const action of actions) {
    await allowAction(action);
  }
}
