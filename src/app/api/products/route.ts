import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db/prisma';

const ALLOWED_ORIGINS = [
  'https://anna-ecommerce.web.app',
  'https://anartist.turskyi.com',
  'https://uk.anartist.turskyi.com',
  'https://pl.anartist.turskyi.com',
  'https://en.anartist.turskyi.com',
  'https://es.anartist.turskyi.com',
];

function isOriginAllowed(origin: string): boolean {
  if (ALLOWED_ORIGINS.includes(origin)) return true;
  return /^https:\/\/[a-z0-9-]+\.anartist\.turskyi\.com$/i.test(origin);
}

function getCorsHeaders(origin: string | null) {
  const allowedOrigin =
    origin && isOriginAllowed(origin)
      ? origin
      : ALLOWED_ORIGINS[0];

  return {
    'Access-Control-Allow-Origin': allowedOrigin,
    'Access-Control-Allow-Methods': 'GET, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    Vary: 'Origin',
  };
}

export async function GET(request: NextRequest) {
  const url = new URL(request.nextUrl);
  const page = url.searchParams.get('page');

  let products;
  let totalPages;

  if (page) {
    const currentPage = parseInt(page);
    const pageSize = 8;
    const heroItemCount = 1;

    const totalItemCount = await prisma.product.count();
    totalPages = Math.ceil((totalItemCount - heroItemCount) / pageSize);
    products = await prisma.product.findMany({
      orderBy: { id: 'desc' },
      skip: (currentPage - 1) * pageSize,
      take: pageSize,
    });
  } else {
    products = await prisma.product.findMany({
      orderBy: { id: 'desc' },
    });
  }

  const origin = request.headers.get('origin');
  const headers = getCorsHeaders(origin);

  return NextResponse.json({ products, totalPages }, { headers });
}

// Respond to preflight OPTIONS requests
export async function OPTIONS(request: NextRequest) {
  const origin = request.headers.get('origin');
  const headers = {
    ...getCorsHeaders(origin),
    'Access-Control-Max-Age': '86400',
  };

  return new NextResponse(null, { headers });
}

