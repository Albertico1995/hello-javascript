import { errors } from '@strapi/utils';

export default async (policyContext: any, _config: any, { strapi }: any) => {
  const user = policyContext?.state?.user;
  if (!user) {
    throw new errors.UnauthorizedError('No autenticado.');
  }

  const trabajador = await strapi.db.query('api::trabajador.trabajador').findOne({
    where: { user: { id: user.id } },
    select: ['id', 'cargo'],
  });

  if (!trabajador) {
    throw new errors.ForbiddenError('Trabajador no encontrado para el usuario.');
  }

  const cargo = trabajador.cargo as string;
  if (cargo === 'informatico' || cargo === 'jefe_rrhh') {
    return true;
  }

  throw new errors.ForbiddenError('Acceso denegado.');
};
