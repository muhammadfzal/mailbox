import { DataSource, In, Repository } from 'typeorm'
import { Injectable, OnApplicationBootstrap } from '@nestjs/common'
import { InjectRepository } from '@nestjs/typeorm'
import { BaseClass, ProfileEntity } from '@g42-workspace/shared-api'

@Injectable()
export class UserService extends BaseClass<ProfileEntity> implements OnApplicationBootstrap {
    public constructor(
        @InjectRepository(ProfileEntity)
        private readonly userRepository: Repository<ProfileEntity>,
        private readonly dataSource: DataSource
    ) {
        super(userRepository)
    }

    /**
     * creates a root user if it doesn't exist already on project start
     */
    public onApplicationBootstrap(): void {
        this.createRootUserIfDoesNotExist()
    }

    /**
     * retrieves particular users
     * @param ids ids of the users
     * @returns the user object array
     */

    public async getUsersByIds(ids: string[]) {
        return await this.userRepository.find({
            where: {
                id: In(ids)
            }
        })
    }

    /**
     * creates a root user with default information if it does not exist already
     */
    private async createRootUserIfDoesNotExist(): Promise<void> {
        const user = await this.userRepository.find()

        if (!user) {
            // const role = await this.rolesService.get([
            //   {
            //     name: rootUserDetails.user_type,
            //   },
            // ]);

            //   userEntity.role = [role];
        }
    }
}
