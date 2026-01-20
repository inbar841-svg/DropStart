import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { SharedModule } from './shared/shared.module';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { CatalogModule } from './catalog/catalog.module';
import { SuppliersModule } from './suppliers/suppliers.module';

@Module({
  imports: [SharedModule, AuthModule, UsersModule, CatalogModule, SuppliersModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }
