// import type { Core } from '@strapi/strapi';
import type { Core } from '@strapi/strapi';

async function ensureAuthenticatedRolePermissions(strapi: Core.Strapi) {
  // Enable Authenticated role to access trabajador.find (list) only
  const uid = 'api::trabajador.trabajador';
  const actions = {
    find: `plugin::content-manager.explorer.read`,
    findOne: `plugin::content-manager.explorer.read`,
    create: `plugin::content-manager.explorer.create`,
    update: `plugin::content-manager.explorer.update`,
    delete: `plugin::content-manager.explorer.delete`,
  } as const;

  // In Strapi v5, permissions are for admin-panel vs API differently; we'll ensure API routes are publicly disabled by default
  // and rely on our route policies for runtime checks. No-op here besides placeholder for future permission seeding if needed.
  return;
}

export default {
  /**
   * An asynchronous register function that runs before
   * your application is initialized.
   *
   * This gives you an opportunity to extend code.
   */
  register(/* { strapi }: { strapi: Core.Strapi } */) {},

  /**
   * An asynchronous bootstrap function that runs before
   * your application gets started.
   *
   * This gives you an opportunity to set up your data model,
   * run jobs, or perform some special logic.
   */
  bootstrap({ strapi }: { strapi: Core.Strapi }) {
    return ensureAuthenticatedRolePermissions(strapi);
  },
};
