const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');

  // Clear existing data
  await prisma.task.deleteMany();
  await prisma.user.deleteMany();

  // Hash password
  const hashedPassword = await bcrypt.hash('password123', 10);
  const adminPassword = await bcrypt.hash('admin123', 10);

  // Create admin user
  const admin = await prisma.user.create({
    data: {
      name: 'Admin User',
      email: 'admin@example.com',
      password: adminPassword,
      role: 'ADMIN',
    },
  });

  // Create sample users
  const user1 = await prisma.user.create({
    data: {
      name: 'Rahul Sharma',
      email: 'rahul@example.com',
      password: hashedPassword,
      role: 'USER',
    },
  });

  const user2 = await prisma.user.create({
    data: {
      name: 'Priya Patel',
      email: 'priya@example.com',
      password: hashedPassword,
      role: 'USER',
    },
  });

  const user3 = await prisma.user.create({
    data: {
      name: 'Amit Kumar',
      email: 'amit@example.com',
      password: hashedPassword,
      role: 'USER',
    },
  });

  // Create sample tasks
  const tasks = [
    { title: 'Setup project structure', description: 'Initialize the project with proper folder structure', status: 'COMPLETED', userId: user1.id },
    { title: 'Design database schema', description: 'Create ER diagram and define tables', status: 'COMPLETED', userId: user1.id },
    { title: 'Implement authentication', description: 'Add JWT-based login and registration', status: 'IN_PROGRESS', userId: user1.id },
    { title: 'Build REST API', description: 'Create CRUD endpoints for tasks', status: 'TODO', userId: user2.id },
    { title: 'Create frontend components', description: 'Build React components for the UI', status: 'IN_PROGRESS', userId: user2.id },
    { title: 'Write unit tests', description: 'Add tests for controllers and middleware', status: 'TODO', userId: user3.id },
    { title: 'Deploy to production', description: 'Setup CI/CD and deploy the application', status: 'TODO', userId: user3.id },
    { title: 'Write documentation', description: 'Create README and API documentation', status: 'IN_PROGRESS', userId: admin.id },
  ];

  for (const task of tasks) {
    await prisma.task.create({ data: task });
  }

  console.log('Seeding completed!');
  console.log(`Created ${4} users and ${tasks.length} tasks`);
}

main()
  .catch((e) => {
    console.error('Seeding failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
