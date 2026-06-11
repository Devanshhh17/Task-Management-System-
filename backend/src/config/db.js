const { PrismaClient } = require('@prisma/client');

// Single Prisma client instance (reused across the app)
const prisma = new PrismaClient();

module.exports = prisma;
