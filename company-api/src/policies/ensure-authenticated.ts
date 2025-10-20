import { errors } from '@strapi/utils';

export default (policyContext: any) => {
  if (policyContext?.state?.user) {
    return true;
  }
  throw new errors.UnauthorizedError('No autenticado.');
};
