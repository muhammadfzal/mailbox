import { Injectable } from '@nestjs/common'
import { InjectRepository } from '@nestjs/typeorm'
import { CustomCatchErrorFn, CustomError, PlatformCustomError, HttpStatusCodeEnumerator, IVersion } from '@g42-workspace/shared'
import { VersionEntity, BaseClass } from '@g42-workspace/shared-api'
import { Repository } from 'typeorm'

@Injectable()
export class VersionService extends BaseClass<VersionEntity> {
    public constructor(@InjectRepository(VersionEntity) private readonly versionRepository: Repository<VersionEntity>) {
        super(versionRepository)
    }

    public async getLatestVersionNumber(): Promise<IVersion | PlatformCustomError> {
        return await this.versionRepository
            .findOne({
                order: {
                    created_at: 'DESC'
                }
            })
            .then((version: IVersion) => (!version ? CustomError(HttpStatusCodeEnumerator.NOT_FOUND) : version))
            .catch(CustomCatchErrorFn(HttpStatusCodeEnumerator.BAD_REQUEST))
    }
}
