import { getRepository, Repository } from 'typeorm'
import { Injectable } from '@nestjs/common'
import { InjectRepository } from '@nestjs/typeorm'
import { BaseClass, ConstantsEntity } from '@g42-workspace/shared-api'
import { CustomError, HttpStatusCodeEnumerator, KeyValuePair } from '@g42-workspace/shared'

@Injectable()
export class ConstantsService extends BaseClass<ConstantsEntity> {
    public constructor(@InjectRepository(ConstantsEntity) private readonly constantsRepository: Repository<ConstantsEntity>) {
        super(constantsRepository)
    }

    public async getValueByName(name: string): Promise<string> {
        const retrievedObject = await getRepository(ConstantsEntity).createQueryBuilder().select('value').where({ name: name }).getRawOne()

        if (!retrievedObject) throw CustomError(HttpStatusCodeEnumerator.NOT_FOUND, `The Constant: ${name} not found.`)

        return retrievedObject['value']
    }

    public async getValueByNameFromConstant(name: string): Promise<KeyValuePair> {
        const retrievedObject = await this.get({ name: name })

        if (!retrievedObject)
            throw CustomError(
                HttpStatusCodeEnumerator.NOT_FOUND,
                `The Constant. ${name}
        not found.`
            )

        return {
            ...(retrievedObject?.['misc'] || {})
        }
    }
}
