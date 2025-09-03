import { UseGuards } from '@nestjs/common'
import { Query, Resolver } from '@nestjs/graphql'
import { ICurrentUser, IPermission, PlatformCustomError } from '@g42-workspace/shared'
import { PermissionEntity, PermissionsList } from '@g42-workspace/shared-api'
import { CurrentUser } from '../../user-module/user/current-user.decorator'
import { AuthenticationGuard, RootUserGuard } from '@guards'
import { PermissionService } from './permission.service'

@UseGuards(AuthenticationGuard)
@Resolver(() => PermissionEntity)
export class PermissionResolver {
    public constructor(private readonly permissionsService: PermissionService) {}

    @UseGuards(RootUserGuard)
    @Query(() => PermissionsList)
    public async getPermissions(): Promise<{ items: IPermission[]; count: number } | PlatformCustomError> {
        return this.permissionsService.getAllAndCount(1, 200)
    }

    // @Query(() => [PermissionEntity])
    // public async getMyPermissions(@CurrentUser() { id }: ICurrentUser): Promise<IPermission[] | PlatformCustomError> {
    // 	return this.permissionsService.getPermissionsByUserId(id);
    // }
}
