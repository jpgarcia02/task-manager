"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.LoginHandler = void 0;
const common_1 = require("@nestjs/common");
const jwt_service_1 = require("../../../infrastructure/auth/services/jwt.service");
const response_util_1 = require("../../utilities/response.util");
const jwt = require("jsonwebtoken");
let LoginHandler = class LoginHandler {
    jwtAuthService;
    constructor(jwtAuthService) {
        this.jwtAuthService = jwtAuthService;
    }
    async execute(command) {
        try {
            const user = await this.jwtAuthService.validateUser(command.email, command.password);
            if (!user) {
                return response_util_1.ResponseUtil.error('Credenciales inválidas');
            }
            const sub = typeof user.id === 'string' ? parseInt(user.id, 10) : user.id;
            const payload = {
                sub: sub,
                email: user.email,
                role: user.role
            };
            const token = this.jwtAuthService.generateToken(payload);
            try {
                const decoded = jwt.decode(token);
                console.log('LoginHandler -> token decoded payload:', decoded);
            }
            catch (e) {
                console.warn('No se pudo decodificar token localmente', e);
            }
            return response_util_1.ResponseUtil.success({
                access_token: token,
                user: user.toJSON()
            });
        }
        catch (error) {
            console.error('LoginHandler error:', error);
            return response_util_1.ResponseUtil.error('Error de autenticación: ' + (error?.message || error));
        }
    }
};
exports.LoginHandler = LoginHandler;
exports.LoginHandler = LoginHandler = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [jwt_service_1.JwtAuthService])
], LoginHandler);
//# sourceMappingURL=login.handler.js.map