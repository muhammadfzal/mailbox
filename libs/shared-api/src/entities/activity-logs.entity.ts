// import { IActivityLogs, KeyValuePair } from '@g42-workspace/shared';
// import {
//   BeforeInsert,
//   Column,
//   CreateDateColumn,
//   Entity,
//   JoinColumn,
//   ManyToOne,
//   PrimaryGeneratedColumn,
//   RelationId,
// } from 'typeorm';
// import { ENTITY_NAMES } from '../constants';
// import { ProfileEntity } from './profile.entity';
// import { TeamEntity } from './team.entity';

// @Entity(ENTITY_NAMES.ACTIVITY_LOG)
// export class ActivityLogsEntity implements IActivityLogs {
//   @PrimaryGeneratedColumn('uuid')
//   id: string;

//   @CreateDateColumn({ type: 'timestamptz' })
//   created_at: Date;

//   @ManyToOne(() => TeamEntity, { nullable: true, onDelete: 'SET NULL' })
//   @JoinColumn({ name: 'team_id' })
//   team: TeamEntity;

//   @Column({ type: 'uuid', nullable: true })
//   team_id?: string;

//   @ManyToOne(() => ProfileEntity, { nullable: true, onDelete: 'SET NULL' })
//   @JoinColumn({ name: 'user_id' })
//   user: ProfileEntity;
//   @Column({ type: 'uuid', nullable: true })
//   user_id?: string;

//   @Column({ type: 'text' })
//   action: string;

//   @Column({ type: 'jsonb', nullable: true })
//   details: Record<string, any>;

//   @Column({ type: 'text', nullable: true })
//   comment: string;
// }
