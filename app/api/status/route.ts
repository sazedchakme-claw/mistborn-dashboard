import { NextResponse } from 'next/server'

export const revalidate = 30

export async function GET() {
  const workerUrl = process.env.WORKER_URL
  const readKey = process.env.READ_KEY

  if (!workerUrl || !readKey) {
    return NextResponse.json(
      { error: 'Server configuration missing' },
      { status: 500 }
    )
  }

  try {
    const res = await fetch(`${workerUrl}/status`, {
      headers: { 'X-API-Key': readKey },
      next: { revalidate: 30 },
    })

    if (!res.ok) {
      const text = await res.text()
      return NextResponse.json(
        { error: `Worker returned ${res.status}`, detail: text },
        { status: res.status }
      )
    }

    const data = await res.json()
    return NextResponse.json(data)
  } catch (err: any) {
    return NextResponse.json(
      { error: 'Failed to fetch status', detail: err.message },
      { status: 502 }
    )
  }
}
