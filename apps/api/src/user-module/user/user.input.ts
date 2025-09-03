import { Field, ID, InputType } from '@nestjs/graphql'
import { UserTypeEnumerator } from '@g42-workspace/shared'

@InputType()
export class UpdateUserRoleInput {
    @Field(() => ID, { description: 'The unique ID of the user to update.' })
    userId: string

    @Field(() => [UserTypeEnumerator], { description: 'A list of new roles to assign to the user. This will replace all existing roles.' })
    roleNames: UserTypeEnumerator[]
}
