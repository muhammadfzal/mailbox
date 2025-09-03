import { Field, ObjectType } from '@nestjs/graphql'
import { IVersion } from '@g42-workspace/shared'
import { Entity, PrimaryGeneratedColumn, Column, BeforeUpdate, BeforeInsert } from 'typeorm'

import { ENTITY_NAMES } from '../constants'

@ObjectType()
@Entity(ENTITY_NAMES.VERSION)
export class VersionEntity implements IVersion {
    @Field()
    @PrimaryGeneratedColumn('uuid')
    public id: string

    @Field()
    @Column('varchar', { length: 100, unique: true })
    public version: string

    @Field({ nullable: true })
    @Column('bigint', { nullable: true })
    public created_at: number

    @Field({ nullable: true })
    @Column('bigint', { nullable: true })
    public updated_at: number

    @BeforeInsert()
    public addTime(): void {
        this.created_at = Date.now()
        this.updated_at = Date.now()
    }

    @BeforeUpdate()
    public updateTime(): void {
        this.updated_at = Date.now()
    }
}
