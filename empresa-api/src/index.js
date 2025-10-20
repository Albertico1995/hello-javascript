module.exports = {
  /**
   * An asynchronous register function that runs before
   * your application is initialized.
   *
   * This gives you an opportunity to extend code.
   */
  register(/*{ strapi }*/) {},

  /**
   * An asynchronous bootstrap function that runs before
   * your application gets started.
   *
   * This gives you an opportunity to set up your data model,
   * run jobs, or perform some special logic.
   */
  async bootstrap({ strapi }) {
    // Set up roles and permissions for the trabajador API
    await setupRolesAndPermissions(strapi);
  },
};

async function setupRolesAndPermissions(strapi) {
  const pluginStore = strapi.store({ type: 'plugin', name: 'users-permissions' });
  
  // Get the authenticated role (base role for all users)
  const authenticatedRole = await strapi
    .query('plugin::users-permissions.role')
    .findOne({ where: { type: 'authenticated' } });

  if (!authenticatedRole) {
    console.log('Authenticated role not found, skipping permissions setup');
    return;
  }

  // Define the roles and their permissions
  const rolesConfig = {
    'Informático': {
      description: 'Rol de informático con control total',
      permissions: {
        'api::trabajador.trabajador': ['find', 'findOne', 'create', 'update', 'delete']
      }
    },
    'Jefe de Recursos Humanos': {
      description: 'Rol de Jefe de RRHH con permisos de CRUD',
      permissions: {
        'api::trabajador.trabajador': ['find', 'findOne', 'create', 'update', 'delete']
      }
    },
    'Trabajador': {
      description: 'Rol de trabajador con permisos de solo lectura',
      permissions: {
        'api::trabajador.trabajador': ['find', 'findOne']
      }
    }
  };

  // Create or update each role
  for (const [roleName, config] of Object.entries(rolesConfig)) {
    let role = await strapi
      .query('plugin::users-permissions.role')
      .findOne({ where: { name: roleName } });

    if (!role) {
      role = await strapi.query('plugin::users-permissions.role').create({
        data: {
          name: roleName,
          description: config.description,
          type: roleName.toLowerCase().replace(/\s+/g, '-'),
        }
      });
      console.log(`Created role: ${roleName}`);
    }

    // Set permissions for this role
    const permissions = await strapi
      .query('plugin::users-permissions.permission')
      .findMany({
        where: {
          role: role.id,
        }
      });

    // First, disable all permissions for this role
    for (const permission of permissions) {
      await strapi.query('plugin::users-permissions.permission').update({
        where: { id: permission.id },
        data: { enabled: false }
      });
    }

    // Then enable the specific permissions for this role
    for (const [apiName, actions] of Object.entries(config.permissions)) {
      for (const action of actions) {
        const permission = await strapi
          .query('plugin::users-permissions.permission')
          .findOne({
            where: {
              role: role.id,
              action: `${apiName}.${action}`,
            }
          });

        if (permission) {
          await strapi.query('plugin::users-permissions.permission').update({
            where: { id: permission.id },
            data: { enabled: true }
          });
        } else {
          // Create the permission if it doesn't exist
          await strapi.query('plugin::users-permissions.permission').create({
            data: {
              action: `${apiName}.${action}`,
              role: role.id,
              enabled: true,
            }
          });
        }
      }
    }

    console.log(`Configured permissions for role: ${roleName}`);
  }

  console.log('Roles and permissions setup completed');
}
