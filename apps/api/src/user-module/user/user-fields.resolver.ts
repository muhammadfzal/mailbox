import { Context, Int, Parent, ResolveField, Resolver } from '@nestjs/graphql'
import { ProfileEntity } from '@g42-workspace/shared-api'
import { adminOrUserGuard } from '../../decorators/field-access.decorator'
import { IContext } from '@g42-workspace/shared'
import { UserService } from './user.service'

/**
 * This Resolver is for EntityFields only
 * */

@Resolver(() => ProfileEntity)
export class UserFieldsResolver {
    public constructor(private readonly userService: UserService) {}
    /**
     * Security Resolvers
     * **/

    // @ResolveField(() => String, { name: 'email' })
    // @adminOrUserGuard()
    // async email(@Parent() user: ProfileEntity, @Context() _context: IContext): Promise<string> {
    //     return user.email;
    // }

    // @ResolveField(() => String, { name: 'full_name', nullable: true })
    // @adminOrUserGuard()
    // async fullName(@Parent() user: ProfileEntity, @Context() _context: IContext): Promise<string> {
    //     return user.full_name;
    // }

    /**
     * This Section is for field Resolvers
     * */
    // @ResolveField(() => Boolean, { name: 'profile_complete' })
    // async resolveProfileComplete(@Parent() user: UserEntity): Promise<boolean> {
    //     return await this.userService.checkIfUserHasCompletedProfile(user);
    // }

    // @ResolveField(() => Boolean, { name: 'entry_exists' })
    // async resolveEntryExists(@Parent() user: UserEntity): Promise<boolean> {
    //     return !await this.userService.checkIfUserAllowedToCreateEntry(user.id);
    // }

    // @ResolveField(() => EntryEntity, { name: 'entry', nullable: true })
    // async getUserEntry(@Parent() user: UserEntity): Promise<IEntry> {
    //     return await this.userService.getUserEntry(user.id);
    // }

    // @ResolveField(() => Boolean, { name: 'peer_voted' })
    // async resolvePeerVoted(@Parent() user: UserEntity): Promise<boolean> {
    //     return !await this.userService.checkIfUserAllowedToPeerVote(user.id);
    // }

    // @ResolveField(() => Boolean, { name: 'normal_voted' })
    // async resolveNormalVoted(@Parent() user: UserEntity, @Context() context: IContext): Promise<boolean> {
    //     if (context?.user?.roles?.includes(UserTypeEnumerator.ADMIN) || context?.user?.roles?.includes(UserTypeEnumerator.JUDGE))
    //         return false;

    //     return !await this.userService.checkIfUserAllowedToNormalVote(user.id);
    // }
}
