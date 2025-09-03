import { IConstants, KeyValuePair } from '@g42-workspace/shared'
import { Field, ObjectType } from '@nestjs/graphql'
import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm'
import { ENTITY_NAMES } from '../constants'
import GraphQLJSON from 'graphql-type-json'

@ObjectType()
@Entity(ENTITY_NAMES.CONSTANTS)
export class ConstantsEntity implements IConstants {
    @Field()
    @PrimaryGeneratedColumn('uuid')
    public id: string

    @Field()
    @Column('varchar', { unique: true })
    public name: string

    @Field()
    @Column('varchar', { nullable: true })
    public value: string

    @Field()
    @Column('bigint', { nullable: true })
    public number_value: number

    @Field(() => GraphQLJSON, { nullable: true })
    @Column('json', { nullable: true })
    public misc: KeyValuePair
}
