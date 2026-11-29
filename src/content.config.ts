import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const contentStatusEnum = z.enum(['DRAFT', 'REVIEW', 'APPROVED', 'PUBLISHED']);
const sourceTypeEnum = z.enum([
  'INDEPENDENT_TEST',
  'PROVIDER_PUBLIC_INFO',
  'THIRD_PARTY_PUBLIC',
  'EDITORIAL_ANALYSIS',
  'UNVERIFIED',
]);

const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    slug: z.string(),
    category: z.enum(['测速', '稳定性', '线路', 'IP', '客户端', '可信度']),
    tier: z.enum(['S', 'A', 'B']).default('A'),
    primaryKeyword: z.string(),
    directAnswer: z.string(),
    publishedAt: z.string(),
    updatedAt: z.string(),
    lastVerifiedAt: z.string(),
    sourceType: sourceTypeEnum,
    sources: z.array(z.string()).min(1),
    contentStatus: contentStatusEnum,
    faqs: z
      .array(
        z.object({
          question: z.string(),
          answer: z.string(),
        })
      )
      .default([]),
    relatedSlugs: z.array(z.string()).default([]),
  }),
});

export const collections = {
  articles,
};
