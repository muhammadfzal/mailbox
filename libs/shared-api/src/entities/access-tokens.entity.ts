import { Field, ObjectType } from '@nestjs/graphql'
import { BeforeInsert, BeforeUpdate, Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm'
import { ENTITY_NAMES } from '../constants'

import { IAccessToken, IUserProfile, ProviderTypeEnumerator } from '@g42-workspace/shared'
import { ProfileEntity } from './profile.entity'

@ObjectType()
@Entity(ENTITY_NAMES.ACCESS_TOKEN)
export class AccessTokenEntity implements IAccessToken {
    @Field()
    @PrimaryGeneratedColumn('uuid')
    public id: string

    @Field()
    @Column('varchar')
    public refresh_token: string

    @Field(() => ProviderTypeEnumerator, { nullable: true })
    @Column({ type: 'enum', enum: ProviderTypeEnumerator, nullable: true })
    public provider: ProviderTypeEnumerator

    @Field(() => ProfileEntity, { nullable: true })
    @ManyToOne(() => ProfileEntity, { onDelete: 'CASCADE' })
    @JoinColumn({ name: 'userId' })
    public user: IUserProfile

    @Field()
    @Column('double precision')
    public expiry_datetime: number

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
