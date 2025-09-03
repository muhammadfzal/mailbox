import { NextRequest, NextResponse } from 'next/server'

export async function GET(req: NextRequest) {
    const header = req.headers
    const cookieHeader = header.get('x-cookie-valid')
    const headerInfo = cookieHeader ? JSON.parse(cookieHeader) : undefined

    return NextResponse.json({ headerInfo })
}
