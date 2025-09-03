import { Layout } from '@components'
import React from 'react'

export default function MainLayout({ children }: { children: React.ReactNode }) {
    return (
        <Layout>
            <div>hjs</div>
            {children}
        </Layout>
    )
}
