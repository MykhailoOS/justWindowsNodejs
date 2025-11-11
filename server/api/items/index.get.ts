import { z } from 'zod'
import { prisma } from '~/server/utils/prisma'

const querySchema = z.object({
  page: z.coerce.number().min(1).default(1),
  limit: z.coerce.number().min(1).max(100).default(24),
  os: z.enum(['WINDOWS', 'MACOS', 'LINUX', 'CROSS_PLATFORM']).optional(),
  type: z.enum(['PROGRAM', 'BUILD']).optional(),
  architecture: z.enum(['X64', 'X86', 'ARM64', 'UNIVERSAL']).optional(),
  license: z.enum(['FREE', 'OPENSOURCE', 'TRIAL', 'COMMERCIAL', 'UNKNOWN']).optional(),
  categoryId: z.coerce.number().optional(),
  sort: z.enum(['popular', 'new', 'rating', 'downloads']).default('popular'),
  search: z.string().optional(),
  lang: z.string().default('ru'),
})

export default defineEventHandler(async (event) => {
  const query = getQuery(event)
  const validation = querySchema.safeParse(query)

  if (!validation.success) {
    throw createError({
      statusCode: 400,
      message: 'Validation error',
      data: validation.error.errors,
    })
  }

  const { page, limit, os, type, architecture, license, categoryId, sort, search, lang } = validation.data

  const where: any = {
    isPublished: true,
    publishedAt: { lte: new Date() },
  }

  if (os) where.os = os
  if (type) where.type = type
  if (architecture) where.architecture = architecture
  if (license) where.license = license
  if (categoryId) where.categoryId = categoryId

  if (search) {
    where.translations = {
      some: {
        lang,
        OR: [
          { title: { contains: search } },
          { shortDesc: { contains: search } },
          { description: { contains: search } },
        ],
      },
    }
  }

  let orderBy: any = {}
  switch (sort) {
    case 'new':
      orderBy = { publishedAt: 'desc' }
      break
    case 'rating':
      orderBy = { rating: 'desc' }
      break
    case 'downloads':
      orderBy = { downloads: 'desc' }
      break
    default:
      orderBy = [{ isFeatured: 'desc' }, { downloads: 'desc' }]
  }

  const [items, total] = await Promise.all([
    prisma.item.findMany({
      where,
      orderBy,
      skip: (page - 1) * limit,
      take: limit,
      include: {
        translations: {
          where: { lang },
        },
        category: {
          include: {
            translations: {
              where: { lang },
            },
          },
        },
        tags: {
          include: {
            tag: {
              include: {
                translations: {
                  where: { lang },
                },
              },
            },
          },
          take: 5,
        },
        versions: {
          orderBy: { createdAt: 'desc' },
          take: 1,
        },
      },
    }),
    prisma.item.count({ where }),
  ])

  return {
    items: items.map((item) => ({
      ...item,
      id: item.id.toString(),
      createdBy: item.createdBy.toString(),
      translation: item.translations[0] || null,
      categoryTranslation: item.category?.translations[0] || null,
      latestVersion: item.versions[0] || null,
    })),
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    },
  }
})
