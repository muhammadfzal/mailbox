import { Repository } from 'typeorm'
import { Injectable } from '@nestjs/common'
import { InjectRepository } from '@nestjs/typeorm'

import { ReferralEntity, BaseClass } from '@g42-workspace/shared-api'

@Injectable()
export class ReferralService extends BaseClass<ReferralEntity> {
    public constructor(@InjectRepository(ReferralEntity) private readonly referralRepository: Repository<ReferralEntity>) {
        super(referralRepository)
    }
}
