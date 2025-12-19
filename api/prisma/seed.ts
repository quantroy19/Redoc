import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('Start seeding...')

  const user = await prisma.user.create({
    data: {
      email: 'admin@redoc.com',
      name: 'Admin User',
    },
  })

  console.log('Created user:', user)
  console.log('Seeding finished.')
}

main()
  .catch(e => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
