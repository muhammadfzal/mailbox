import { KeyValuePair, PlatformCustomError } from '@g42-workspace/shared'
import { Args, Query, Resolver } from '@nestjs/graphql'
import GraphQLJSON from 'graphql-type-json'
import { ConstantsService } from './constants.service'

@Resolver(() => GraphQLJSON)
export class ConstantResolver {
    public constructor(public readonly constantsService: ConstantsService) {}

    @Query(() => GraphQLJSON)
    public async getValueByNameFromConstant(@Args('name') name: string): Promise<
        | {
              dictionary: KeyValuePair
          }
        | PlatformCustomError
    > {
        return { dictionary: {} }
        // return this.constantsService.getValueByNameFromConstant(name);
    }
}
