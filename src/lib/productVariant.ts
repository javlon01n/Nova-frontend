import { Product, ProductVariant } from "./types/product";

export function getDefaultVariant(product: Product): ProductVariant | undefined {
    const variants = product.productVariants || [];
    return variants.find((variant) => variant.stock > 0) || variants[0];
}
