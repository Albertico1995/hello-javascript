import type { Context } from 'koa';

// Allowed actions by cargo:
// - 'informatico': full access
// - 'jefe_rrhh': CRUD access
// - 'otro': read-only (find, findOne)

const READ_ACTIONS = new Set(['find']);

export default async function cargoPermissionsPolicy(ctx: Context, next: () => Promise<unknown>) {
  const { state } = ctx;

  // Require authentication for all worker routes; unauthenticated blocked
  const user = state.user;
  if (!user) {
    ctx.unauthorized('Debe autenticarse');
    return;
  }

  // Determine action from route handler key (e.g., 'api::worker.worker.find')
  const handler = (ctx as any).state?.route?.handler as string | undefined;
  const action = handler ? handler.split('.').pop() || '' : '';

  // Load worker profile for the authenticated user (if exists)
  const userId = user.id;
  const worker = await strapi.entityService
    .findMany('api::worker.worker', {
      filters: { user: { id: userId } },
      limit: 1,
    })
    .then((list: any[]) => list[0]);

  // If no worker profile, deny write operations, allow reads
  if (!worker) {
    if (!READ_ACTIONS.has(action)) {
      ctx.forbidden('No tiene permisos para esta operación');
      return;
    }
    return next();
  }

  const cargo = worker.cargo as 'informatico' | 'jefe_rrhh' | 'otro';

  if (cargo === 'informatico') {
    // Full access
    return next();
  }

  if (cargo === 'jefe_rrhh') {
    // CRUD allowed
    return next();
  }

  // Others: read-only
  if (READ_ACTIONS.has(action)) {
    return next();
  }

  ctx.forbidden('No tiene permisos para esta operación');
}
