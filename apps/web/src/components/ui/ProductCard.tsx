import Image from 'next/image';

interface ProductCardProps {
    title: string;
    price: number;
    image: string;
    slug: string;
}

export function ProductCard({ title, price, image, slug }: ProductCardProps) {
    return (
        <div className="group relative rounded-xl overflow-hidden bg-slate-800 border border-slate-700 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
            <div className="aspect-square relative w-full overflow-hidden">
                <Image
                    src={image}
                    alt={title}
                    fill
                    className="object-cover object-center group-hover:scale-110 transition-transform duration-500 ease-out"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
            </div>

            <div className="p-5 space-y-3">
                <h3 className="text-lg font-semibold text-white leading-tight truncate">
                    <a href={`/products/${slug}`}>
                        <span aria-hidden="true" className="absolute inset-0" />
                        {title}
                    </a>
                </h3>

                <div className="flex items-center justify-between">
                    <p className="text-xl font-bold text-orange-400">
                        ₪{price.toFixed(2)}
                    </p>
                    <span className="text-xs text-slate-400 font-medium bg-slate-700/50 px-2 py-1 rounded">
                        במלאי
                    </span>
                </div>

                <div className="pt-2">
                    <button className="w-full bg-orange-600 hover:bg-orange-500 text-white font-bold py-2.5 px-4 rounded-lg shadow-lg border-b-4 border-orange-800 hover:border-orange-700 active:border-b-0 active:translate-y-1 transition-all">
                        הוסף לעגלה
                    </button>
                </div>
            </div>
        </div>
    );
}
