import { prisma } from '~/server/utils/prisma'

export default defineEventHandler(async (event) => {
  const slug = getRouterParam(event, 'slug')
  const query = getQuery(event)
  const lang = (query.lang as string) || 'ru'

  if (!slug) {
    throw createError({
      statusCode: 400,
      message: 'Slug is required',
    })
  }

  const item = await prisma.item.findUnique({
    where: { slug },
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
      },
      versions: {
        orderBy: { createdAt: 'desc' },
        include: {
          files: {
            where: { isActive: true },
          },
        },
      },
      screenshots: {
        orderBy: { sort: 'asc' },
      },
      creator: {
        select: {
          id: true,
          displayName: true,
          role: true,
          profile: {
            select: {
              avatarPath: true,
            },
          },
        },
      },
    },
  })

  if (!item) {
    throw createError({
      statusCode: 404,
      message: 'Item not found',
    })
  }

  if (!item.isPublished || (item.publishedAt && item.publishedAt > new Date())) {
    throw createError({
      statusCode: 404,
      message: 'Item not found',
    })
  }

  await prisma.item.update({
    where: { id: item.id },
    data: { views: { increment: 1 } },
  })

  return {
    ...item,
    id: item.id.toString(),
    createdBy: item.createdBy.toString(),
    translation: item.translations[0] || null,
    categoryTranslation: item.category?.translations[0] || null,
    creator: {
      ...item.creator,
      id: item.creator.id.toString(),
    },
  }
})
