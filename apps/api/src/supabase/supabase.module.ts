// // supabase/supabase.module.ts
// import { Module, Global } from '@nestjs/common';
// import { createClient } from '@supabase/supabase-js';
// import { ConfigService } from '@nestjs/config';

// @Global()
// @Module({
//   providers: [
//     {
//       provide: 'SUPABASE_CLIENT',
//       useFactory: (configService: ConfigService) => {
//         const url = configService.get<string>('SUPABASE_URL');
//         const serviceRoleKey = configService.get<string>('SUPABASE_SERVICE_ROLE_KEY');

//         return createClient(url, serviceRoleKey);
//       },
//       inject: [ConfigService],
//     }
//   ],
//   exports: ['SUPABASE_CLIENT']
// })
// export class SupabaseModule {}
