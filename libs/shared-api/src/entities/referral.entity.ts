import { IReferral } from '@g42-workspace/shared'
import { Field, InputType, ObjectType } from '@nestjs/graphql'
import { Entity, PrimaryGeneratedColumn, Column, BeforeInsert, BeforeUpdate } from 'typeorm'
import { ENTITY_NAMES } from '../constants'

@ObjectType()
@Entity(ENTITY_NAMES.REFERRAL)
export class ReferralEntity implements IReferral {
    @Field()
    @PrimaryGeneratedColumn('uuid')
    public id: string

    @Field()
    @Column('varchar', { length: 100, unique: true })
    public referral_code: string

    @Field()
    @Column('integer')
    public referral_count: number

    @Field()
    @Column('varchar', { nullable: true })
    public referred_by?: string

    @Field({ nullable: true })
    @Column('numeric', { nullable: true })
    public created_at: number

    @Field({ nullable: true })
    @Column('numeric', { nullable: true })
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

@InputType()
export class InputReferral {
    @Field()
    public referral_code: string

    @Field()
    public referral_count: number

    @Field()
    public referred_by: string
}

@InputType()
export class UpdateReferral {
    @Field({ nullable: true })
    public referral_code: string

    @Field({ nullable: true })
    public referral_count?: number

    @Field({ nullable: true })
    public referred_by?: string
}
