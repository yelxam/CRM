import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { LoginDto, RegisterDto, Role } from '@crm/types';

@Injectable()
export class AuthService {
    constructor(
        private usersService: UsersService,
        private jwtService: JwtService
    ) { }

    async validateUser(email: string, pass: string): Promise<any> {
        const user = await this.usersService.findOne(email);
        if (user && await bcrypt.compare(pass, user.password)) {
            const { password, ...result } = user;
            return result;
        }
        return null;
    }

    async login(user: any) {
        const payload = { email: user.email, sub: user.id, role: user.role, tenantId: user.tenantId };
        return {
            accessToken: this.jwtService.sign(payload),
            user,
        };
    }

    async register(registerDto: RegisterDto) {
        const hashedPassword = await bcrypt.hash(registerDto.password || '123456', 10);

        // Create Tenant and User transactionally (via UsersService logic)
        // Slug generation would need to be more robust in production
        const slug = registerDto.companyName?.toLowerCase().replace(/\s+/g, '-') || `tenant-${Date.now()}`;

        const user = await this.usersService.createWithTenant(
            {
                email: registerDto.email,
                password: hashedPassword,
                name: registerDto.name,
                role: Role.ADMIN, // First user is Admin
            },
            {
                name: registerDto.companyName || 'My Company',
                slug: slug
            }
        );
        const { password, ...result } = user;
        return this.login(result);
    }
}
