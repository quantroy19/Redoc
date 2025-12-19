import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('Start seeding...')

  const items = await prisma.item.createMany({
    data: [
      {
        name: 'Laptop Dell XPS 15',
        type: 'Electronics',
        category: 'Computer',
        price: 25000000,
      },
      {
        name: 'iPhone 15 Pro',
        type: 'Electronics',
        category: 'Phone',
        price: 30000000,
      },
      {
        name: 'Office Chair',
        type: 'Furniture',
        category: 'Seating',
        price: 3500000,
      },
      {
        name: 'Desk Lamp',
        type: 'Furniture',
        category: 'Lighting',
        price: 750000,
      },
      {
        name: 'Coffee Maker',
        type: 'Appliances',
        category: 'Kitchen',
        price: 2500000,
      },
    ],
  })

  console.log('Created items:', items.count)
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
