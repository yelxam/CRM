import { PrismaClient, Role } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
    const email = 'admin@crm.com';
    const password = 'admin123';
    const hashedPassword = await bcrypt.hash(password, 10);

    // Check if admin exists
    const existingUser = await prisma.user.findUnique({
        where: { email },
    });

    if (!existingUser) {
        console.log(`Creating Admin User: ${email}`);

        // Create a default Tenant
        const tenant = await prisma.tenant.create({
            data: {
                name: 'System Tenant',
                slug: 'system-tenant',
            },
        });

        // Create Admin User
        await prisma.user.create({
            data: {
                email,
                password: hashedPassword,
                name: 'Super Admin',
                role: Role.SUPERADMIN,
                tenantId: tenant.id,
            },
        });

        console.log('Super Admin created successfully');
    } else {
        console.log('Super Admin already exists');
    }
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
