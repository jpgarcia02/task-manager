"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthModule = void 0;
const common_1 = require("@nestjs/common");
const jwt_1 = require("@nestjs/jwt");
const passport_1 = require("@nestjs/passport");
const config_1 = require("@nestjs/config");
const auth_controller_1 = require("../controllers/auth.controller");
const login_handler_1 = require("../../application/auth/handlers/login.handler");
const register_handler_1 = require("../../application/auth/handlers/register.handler");
const jwt_service_1 = require("../../infrastructure/auth/services/jwt.service");
const jwt_strategy_1 = require("../../infrastructure/auth/strategies/jwt.strategy");
const UserRepository_1 = require("../../infrastructure/postgres-db/repositories/UserRepository");
const postgres_service_1 = require("../../infrastructure/postgres-db/postgres.service");
let AuthModule = class AuthModule {
};
exports.AuthModule = AuthModule;
exports.AuthModule = AuthModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot({ isGlobal: true }),
            passport_1.PassportModule.register({ defaultStrategy: 'jwt' }),
            jwt_1.JwtModule.registerAsync({
                imports: [config_1.ConfigModule],
                inject: [config_1.ConfigService],
                useFactory: async (config) => ({
                    secret: config.get('JWT_SECRET') || 'Yp3x9A7vB2kLmN4qR8sTz1UfGh6JdPwX',
                    signOptions: {
                        expiresIn: config.get('JWT_EXPIRATION') || '1h',
                    },
                }),
            }),
        ],
        controllers: [auth_controller_1.AuthController],
        providers: [
            login_handler_1.LoginHandler,
            register_handler_1.RegisterHandler,
            jwt_service_1.JwtAuthService,
            jwt_strategy_1.JwtStrategy,
            UserRepository_1.UserRepository,
            postgres_service_1.PostgresService,
        ],
        exports: [
            jwt_service_1.JwtAuthService,
            passport_1.PassportModule,
            jwt_1.JwtModule,
        ],
    })
], AuthModule);
//# sourceMappingURL=auth.module.js.map