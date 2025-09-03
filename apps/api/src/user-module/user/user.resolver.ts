import { Args, Context, Int, Mutation, Query, Resolver } from '@nestjs/graphql'
import { UseGuards } from '@nestjs/common'
import {
    DEFAULT_PAGE,
    DEFAULT_PAGE_SIZE_LIMIT,
    getEnumeratorKeys,
    IContext,
    IItemsWithCount,
    PermissionsEnumerator,
    PlatformCustomError,
    UserTypeEnumerator
} from '@g42-workspace/shared'
import { ProfileEntity } from '@g42-workspace/shared-api'
import { UserService } from './user.service'
import { AuthenticationGuard, RootUserGuard } from '@guards'
import { AssignPermissions } from '@permission'
import { UpdateUserRoleInput } from './user.input'

@Resolver(() => ProfileEntity)
export class UserResolver {
    public constructor(private readonly userService: UserService) {}

    // @AssignPermissions(PermissionsEnumerator.SELF_UPDATE_USER)
    // @UseGuards(AuthenticationGuard)
    // @Mutation(() => UserEntity)
    // public async updateUserRegisterEntryPeerVote(
    //     @Args('updateInput', { nullable: true }) userUpdate: UserSelfUpdateInput,
    //     @Args('design_id') designId: string,
    //     @Context() context: IContext
    // ): Promise<IUser | PlatformCustomError> {
    //     return await this.userService.updateUserRegisterEntryPeerVote(userUpdate, designId, context.user.id);
    // }

    @UseGuards(AuthenticationGuard, RootUserGuard)
    @Query(() => [String])
    public getUserTypes(): string[] {
        return getEnumeratorKeys(UserTypeEnumerator)
    }
}
