import { Injectable } from '@nestjs/common'
import { InjectRepository } from '@nestjs/typeorm'
import { CustomCatchErrorFn, PlatformCustomError, HttpStatusCodeEnumerator, IUserProfile } from '@g42-workspace/shared'
import { ProfileEntity } from '@g42-workspace/shared-api'
import { Repository } from 'typeorm'

@Injectable()
export class UsersRolesPermissionsService {
    public constructor(@InjectRepository(ProfileEntity) private readonly userRepository: Repository<ProfileEntity>) {}

    public async getUserWithRolesAndPermissions(id: string): Promise<IUserProfile | PlatformCustomError> {
        return await this.userRepository
            .findOne({
                where: { id },
                relations: ['roles', 'roles.permissions']
            })
            .catch(CustomCatchErrorFn(HttpStatusCodeEnumerator.NOT_FOUND))
    }
}
