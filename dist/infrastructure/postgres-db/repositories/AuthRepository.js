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
exports.AuthRepository = void 0;
const common_1 = require("@nestjs/common");
const jwt_1 = require("@nestjs/jwt");
const DomainAuth_1 = require("../../../domain/auth/DomainAuth");
const bcrypt = require("bcrypt");
const UserRepository_1 = require("./UserRepository");
let AuthRepository = class AuthRepository {
    jwtService;
    userRepository;
    constructor(jwtService, userRepository) {
        this.jwtService = jwtService;
        this.userRepository = userRepository;
    }
    async validateUser(email, password) {
        const user = await this.userRepository.findByEmail(email);
        if (!user)
            return null;
        const isValidPassword = await bcrypt.compare(password, user.password);
        if (!isValidPassword)
            return null;
        return user;
    }
    generateToken(auth) {
        const payload = auth.toJSON();
        return this.jwtService.sign(payload);
    }
    async validateToken(token) {
        try {
            const payload = this.jwtService.verify(token);
            return new DomainAuth_1.DomainAuth(payload.userId, payload.email, payload.role);
        }
        catch {
            return null;
        }
    }
    async hashPassword(password) {
        const salt = await bcrypt.genSalt();
        return bcrypt.hash(password, salt);
    }
};
exports.AuthRepository = AuthRepository;
exports.AuthRepository = AuthRepository = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [jwt_1.JwtService,
        UserRepository_1.UserRepository])
], AuthRepository);
//# sourceMappingURL=AuthRepository.js.map