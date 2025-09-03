import { Repository } from 'typeorm'
import { Injectable } from '@nestjs/common'
import { InjectRepository } from '@nestjs/typeorm'
import { IAccessToken } from '@g42-workspace/shared'
import { AccessTokenEntity } from '@g42-workspace/shared-api'

@Injectable()
export class AccessTokenService {
    public constructor(@InjectRepository(AccessTokenEntity) private readonly accessTokenRepository: Repository<AccessTokenEntity>) {}

    public async addToken(accessToken: IAccessToken): Promise<boolean> {
        return await this.accessTokenRepository
            .save(this.accessTokenRepository.create(accessToken))
            .then(() => true)
            .catch((error) => {
                return false
            })
    }

    public async findRefreshToken(refreshToken: string): Promise<IAccessToken> {
        return await this.accessTokenRepository.findOne({
            where: { refresh_token: refreshToken },
            relations: ['user.roles']
        })
    }

    public async deleteOldToken(token: IAccessToken): Promise<boolean> {
        return await this.accessTokenRepository
            .delete(token)
            .then(() => true)
            .catch(() => false)
    }
}
