"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();
async function main(tenantId) {
    console.log('Starting verification...');
    const workflow = await prisma.workflow.create({
        data: {
            name: 'Test Workflow',
            tenantId: tenantId,
            active: true,
            nodes: [
                { id: '1', type: 'webhookStart', data: { label: 'Start' } },
                { id: '2', type: 'action', data: { label: 'Action' } }
            ],
            edges: [
                { id: 'e1-2', source: '1', target: '2' }
            ]
        }
    });
    console.log('Created workflow:', workflow.id);
    const execution = await prisma.workflowExecution.create({
        data: {
            workflowId: workflow.id,
            status: 'PENDING',
            input: { foo: 'bar' }
        }
    });
    console.log('Created execution:', execution.id);
    await prisma.workflowExecution.delete({ where: { id: execution.id } });
    await prisma.workflow.delete({ where: { id: workflow.id } });
    console.log('Verification successful!');
}
async function run() {
    let tenant = await prisma.tenant.findFirst();
    if (!tenant) {
        tenant = await prisma.tenant.create({
            data: {
                name: 'Test Tenant',
                slug: `test-tenant-${Date.now()}`
            }
        });
    }
    try {
        await main(tenant.id);
    }
    catch (e) {
        console.error(e);
        process.exit(1);
    }
    finally {
        await prisma.$disconnect();
    }
}
run();
//# sourceMappingURL=verify_workflow_schema.js.map