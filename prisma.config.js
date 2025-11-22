// ...existing code...
module.exports = {
  schema: './prisma/schema.prisma',
  datasource: {
    db: {
      provider: 'sqlite',
      url: process.env.DATABASE_URL || 'file:./dev.db',
    },
  },
};
// ...existing code...