import { Injectable, NotFoundException } from '@nestjs/common'
import { CreateItemDto } from './dto/create-item.dto'
import { UpdateItemDto } from './dto/update-item.dto'
import { QueryItemsDto } from './dto/query-items.dto'
import { PrismaService } from '../prisma.service'

@Injectable()
export class ItemsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createItemDto: CreateItemDto) {
    return this.prisma.item.create({
      data: createItemDto,
    })
  }

  async findAll(query: QueryItemsDto) {
    const { page = 1, limit = 5, sortBy = 'createdAt', sortOrder = 'desc', search, type, category } = query

    const skip = (page - 1) * limit

    // Build where clause
    const where: any = { deletedAt: null }

    if (search) {
      where.OR = [{ name: { contains: search } }, { type: { contains: search } }, { category: { contains: search } }]
    }

    if (type) {
      where.type = { contains: type }
    }

    if (category) {
      where.category = { contains: category }
    }

    // Get total count for pagination
    const total = await this.prisma.item.count({ where })

    // Get paginated items
    const items = await this.prisma.item.findMany({
      where,
      orderBy: { [sortBy]: sortOrder },
      skip,
      take: limit,
    })

    return {
      items,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    }
  }

  async findAllWithDeleted() {
    return this.prisma.item.findMany({
      orderBy: { createdAt: 'desc' },
    })
  }

  async findOne(id: number) {
    const item = await this.prisma.item.findUnique({
      where: { id },
    })

    if (!item || item.deletedAt) {
      throw new NotFoundException(`Item with ID ${id} not found`)
    }

    return item
  }

  async update(id: number, updateItemDto: UpdateItemDto) {
    await this.findOne(id)

    return this.prisma.item.update({
      where: { id },
      data: updateItemDto,
    })
  }

  async softDelete(id: number) {
    await this.findOne(id)

    await this.prisma.item.update({
      where: { id },
      data: { deletedAt: new Date() },
    })
  }
}
