import { Prisma } from '@prisma/client';

export type productWithImages = Prisma.ProductGetPayload<{
  include: { images: true };
}>;
