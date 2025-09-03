import { NextResponse } from 'next/server';
// import db from '@/lib/db';
import { getIO } from '@/lib/socket-server';

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  if (!body) return NextResponse.json({ message: "Body required" }, { status: 400 });
  const io = getIO();
  io?.to("dashboard").emit("new-order",{ a: 'ssss', ...body });

  return NextResponse.json({ ok: true }, { status: 201 });
}

// (tuỳ chọn) giữ GET để test nhanh, KHÔNG đọc JSON cho GET
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const data = Object.fromEntries(searchParams.entries());
  console.log('GET DATA /api/orders', data);
  const io = getIO();
  io?.to("dashboard").emit("new-order", { a: 'ssss', ...data });
  return NextResponse.json({ a: 'ssss', ...data });
}