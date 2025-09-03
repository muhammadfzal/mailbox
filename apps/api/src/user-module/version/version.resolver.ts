import { UseGuards } from '@nestjs/common'
import { Args, Mutation, Query, Resolver } from '@nestjs/graphql'
import { CustomCatchErrorFn, HttpStatusCodeEnumerator, IVersion, PlatformCustomError, VERSION_APP } from '@g42-workspace/shared'
import { VersionEntity } from '@g42-workspace/shared-api'
import { AuthenticationGuard, RootUserGuard } from '@guards'
import { VersionService } from './version.service'

@Resolver(() => VersionEntity)
export class VersionResolver {
    public constructor(private readonly versionService: VersionService) {}

    @UseGuards(AuthenticationGuard, RootUserGuard)
    @Mutation(() => VersionEntity)
    public async setVersionNumber(@Args('version') version: string): Promise<IVersion | PlatformCustomError> {
        return await this.versionService.add({ version }).catch(CustomCatchErrorFn(HttpStatusCodeEnumerator.CONFLICT))
    }

    @Query(() => String)
    public getLatestVersionNumber(): string {
        return VERSION_APP
    }

    @UseGuards(AuthenticationGuard, RootUserGuard)
    @Query(() => [VersionEntity])
    public getAllVersionNumbers(): Promise<IVersion[] | PlatformCustomError> {
        return this.versionService.getAllInternal()
    }
}
