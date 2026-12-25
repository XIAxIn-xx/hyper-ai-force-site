import { productMetadata, productPage } from "@/lib/product-pages";

import { productSlugs } from "@/data/products";

type Props = { params: { slug: string } };
export function generateMetadata({ params }: Props) { return productMetadata("en", params.slug); }
export default function Page({ params }: Props) { return productPage("en", params.slug); }

export const dynamicParams = false;
export function generateStaticParams() { return productSlugs.map(slug => ({ slug })); }
