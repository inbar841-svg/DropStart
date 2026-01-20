import { Module } from '@nestjs/common';
import { CJDropshippingAdapter } from './adapters/cj-dropshipping.adapter';
import { MockAdapter } from './adapters/mock.adapter';

@Module({
    providers: [
        CJDropshippingAdapter,
        MockAdapter,
        {
            provide: 'SUPPLIER_ADAPTER',
            // Dynamic logic could go here, for now defaulting to CJ
            useClass: CJDropshippingAdapter,
        },
    ],
    exports: ['SUPPLIER_ADAPTER', CJDropshippingAdapter],
})
export class SuppliersModule { }
