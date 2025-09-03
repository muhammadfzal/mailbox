import { Args, Context, Mutation, Query, registerEnumType, Resolver } from '@nestjs/graphql'
import { IContext, IUserProfile, PlatformCustomError, ProviderTypeEnumerator } from '@g42-workspace/shared'
import { ProfileEntity } from '@g42-workspace/shared-api'
import { REFRESHTOKEN, SIGNUP } from '../../../api-documentation.json'
import { UserAuthenticationService } from './user-authentication.service'

registerEnumType(ProviderTypeEnumerator, {
    name: 'ProviderTypeEnumerator'
})

@Resolver(() => ProfileEntity)
export class UserAuthenticationResolver {
    public constructor(private readonly userAuthenticationService: UserAuthenticationService) {}

    /**
     * This is a temp api for frontend basic view password protection
     * **/
    @Query(() => Boolean)
    public verifyDevelopmentPassword(@Args('password') password: string, @Context() context: IContext): boolean {
        return this.userAuthenticationService.verifyPassword(password, context.req, context.res)
    }

    @Mutation(() => ProfileEntity, { description: SIGNUP })
    public async nextAuthLogin(
        @Args('token') token: string,
        @Args('email') email: string,
        @Args('provider', { type: () => ProviderTypeEnumerator })
        provider: ProviderTypeEnumerator,
        @Context() context: IContext
    ) {
        return await this.userAuthenticationService.nextAuthSignIn(token, email, provider, context.req, context.res)
    }

    @Mutation(() => Boolean)
    public async logout(@Context() context: IContext): Promise<boolean | PlatformCustomError> {
        return await this.userAuthenticationService.signOut(context.req, context.res)
    }

    @Mutation(() => Boolean, { description: REFRESHTOKEN })
    public async refreshToken(@Context() context: IContext): Promise<boolean | PlatformCustomError> {
        return await this.userAuthenticationService.refreshToken(context.req, context.res)
    }
}
