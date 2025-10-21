export const ServiceNames = {
  AUTH_SERVICE: 'AUTH_SERVICE',
  MACHINE_SERVICE: 'MACHINE_SERVICE',
};

export const ServiceRoutes = {
  AUTH: {
    BASE: 'auth',
    REGISTER: 'register',
    LOGIN: 'login',
    REFRESH: 'refresh',
    VALIDATE: 'validate',
  },
  MACHINE: {
    BASE: 'machines',
    CREATE: '',
    GET_ALL: '',
    GET_BY_ID: ':id',
    DELETE: ':id',
  },
};

export const ServicePorts = {
  API_GATEWAY: 3000,
  AUTH_SERVICE: 3001,
  MACHINE_SERVICE: 3002,
};
