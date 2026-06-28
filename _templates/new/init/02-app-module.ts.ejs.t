---
to: apps/backend/src/app.module.ts
---
import { Module } from '@nestjs/common';
import { APP_GUARD } from '@nestjs/core';
import { ThrottlerModule, ThrottlerGuard } from '@nestjs/throttler';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
<% if (hasAuth) { -%>
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
<% if (isMultiTenant) { -%>
import { TenantsModule } from './tenants/tenants.module';
<% } -%>
<% } -%>
<% if (hasFileStorage) { -%>
import { FilesModule } from './files/files.module';
<% } -%>
<% if (hasAuth) { -%>
import { AuthGuard } from './auth/auth.guard';
import { RolesGuard } from './common/guards/roles.guard';
<% } -%>

@Module({
  imports: [
    ThrottlerModule.forRoot([{ ttl: 60000, limit: 60 }]),
    ConfigModule.forRoot({ isGlobal: true }),
    MongooseModule.forRoot(
      process.env.MONGODB_URI ||
        'mongodb://admin:password@localhost:27017/<%= projectName %>?authSource=admin',
    ),
<% if (hasAuth) { -%>
    UsersModule,
    AuthModule,
<% if (isMultiTenant) { -%>
    TenantsModule,
<% } -%>
<% } -%>
<% if (hasFileStorage) { -%>
    FilesModule,
<% } -%>
  ],
  controllers: [AppController],
  providers: [
    AppService,
<% if (hasAuth) { -%>
    {
      provide: APP_GUARD,
      useClass: AuthGuard,
    },
    {
      provide: APP_GUARD,
      useClass: RolesGuard,
    },
<% } -%>
    {
      provide: APP_GUARD,
      useClass: ThrottlerGuard,
    },
  ],
})
export class AppModule {}
