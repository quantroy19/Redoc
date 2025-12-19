import { Injectable, NotFoundException } from '@nestjs/common'
import { CreateItemDto } from './dto/create-item.dto'
import { UpdateItemDto } from './dto/update-item.dto'
import { PrismaService } from '../prisma.service'

@Injectable()
export class ItemsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createItemDto: CreateItemDto) {
    return this.prisma.item.create({
      data: createItemDto,
    })
  }

  async findAll() {
    return this.prisma.item.findMany({
      where: { deletedAt: null },
      orderBy: { createdAt: 'desc' },
    })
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
