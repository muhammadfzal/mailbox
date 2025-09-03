// import { Repository } from 'typeorm';
// import { Injectable } from '@nestjs/common';
// import { InjectRepository } from '@nestjs/typeorm';

// import { BaseClass, ActivityLogsEntity } from '@g42-workspace/shared-api';
// import { IActivityLogs } from '@g42-workspace/shared';
// import { OnEvent } from '@nestjs/event-emitter';

// @Injectable()
// export class ActivityLogsService extends BaseClass<ActivityLogsEntity> {
//     public constructor(
//         @InjectRepository(ActivityLogsEntity) private readonly activityLogsService: Repository<ActivityLogsEntity>) {
//         super(activityLogsService);
//     }

//     @OnEvent('API_LOG', { async: true })
//     public async addLog(log: IActivityLogs): Promise<void> {
//         await this.add(log);
//     }
// }
