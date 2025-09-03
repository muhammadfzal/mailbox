import { Field, ObjectType } from '@nestjs/graphql'
import { ISignTokenResponse } from '@g42-workspace/shared'
import { ProfileEntity } from '@g42-workspace/shared-api'

@ObjectType()
export class SignInResponse implements ISignTokenResponse {
    @Field()
    public access_token: string

    @Field({ nullable: true })
    public refresh_token: string

    @Field(() => ProfileEntity, { nullable: true })
    public user: ProfileEntity
}
