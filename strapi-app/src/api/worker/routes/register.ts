export default {
  routes: [
    {
      method: 'POST',
      path: '/workers/register',
      handler: 'register.register',
      config: {
        policies: ['api::worker.cargo-permissions'],
        middlewares: [],
        auth: false,
      },
      info: { type: 'content-api' },
    },
  ],
};
