"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ServicePorts = exports.ServiceRoutes = exports.ServiceNames = void 0;
exports.ServiceNames = {
    AUTH_SERVICE: 'AUTH_SERVICE',
    MACHINE_SERVICE: 'MACHINE_SERVICE',
};
exports.ServiceRoutes = {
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
exports.ServicePorts = {
    API_GATEWAY: 3000,
    AUTH_SERVICE: 3001,
    MACHINE_SERVICE: 3002,
};
//# sourceMappingURL=service.constants.js.map