"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const common_1 = require("@nestjs/common");
const app_module_1 = require("./app.module");
const common_2 = require("@vm-platform/common");
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule);
    app.useGlobalPipes(new common_1.ValidationPipe({
        whitelist: true,
        transform: true,
        forbidNonWhitelisted: true,
    }));
    app.enableCors();
    const port = process.env.PORT || common_2.ServicePorts.MACHINE_SERVICE;
    await app.listen(port);
    console.log(`Machine service is running on port ${port}`);
}
bootstrap();
//# sourceMappingURL=main.js.map