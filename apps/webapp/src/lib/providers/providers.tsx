import React, { FC } from 'react'
import { ScriptProps } from 'next/script'
import { ApolloWrapper } from '@libs/graphql'
import { SessionProvider } from 'next-auth/react'
import Authorization from './AuthorizatonWrapper'
import LoginWrapper from './LoginWrapper'

type Props = {
    headerInfo?: { isValid: boolean; cookiePresent: boolean; isDev: boolean; isAdmin: boolean }
}

const Providers: FC<ScriptProps & Props> = ({ children, headerInfo }) => {
    return (
        <SessionProvider refetchOnWindowFocus={false} refetchInterval={0}>
            <ApolloWrapper>
                <Authorization parsedHeader={headerInfo}>
                    <LoginWrapper>{children}</LoginWrapper>
                </Authorization>
            </ApolloWrapper>
        </SessionProvider>
    )
}

export default Providers
