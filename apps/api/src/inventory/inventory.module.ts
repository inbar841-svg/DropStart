import { Module } from '@nestjs/common';
import { InventoryService } from './inventory.service';
import { SuppliersModule } from '../suppliers/suppliers.module';

@Module({
    imports: [SuppliersModule],
    providers: [InventoryService],
    exports: [InventoryService],
})
export class InventoryModule { }
