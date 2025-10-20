import type { Context } from 'koa';

export default {
  async register(ctx: Context) {
    const body = ctx.request.body as any;
    const { username, email, password, nombre, apellidos, edad, cargo, anios_experiencia } = body || {};

    if (!email || !password || !nombre || !apellidos || typeof edad !== 'number' || !cargo || typeof anios_experiencia !== 'number') {
      ctx.badRequest('Faltan campos requeridos');
      return;
    }

    // Ensure roles exist
    await strapi.plugin('users-permissions').service('users-permissions').initialize();
    const authenticatedRole = await strapi.db
      .query('plugin::users-permissions.role')
      .findOne({ where: { type: 'authenticated' } });

    // Create user via users-permissions
    const user = await strapi.plugin('users-permissions').service('user').add({
      username: username || email,
      email,
      password,
      confirmed: true,
      blocked: false,
      role: authenticatedRole?.id,
    });

    // Create worker linked to user
    const worker = await strapi.entityService.create('api::worker.worker', {
      data: { nombre, apellidos, edad, cargo, anios_experiencia, user: user.id },
    });

    ctx.body = { user: { id: user.id, email: user.email }, worker };
  },
};
