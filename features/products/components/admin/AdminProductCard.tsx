import ActionsPopover from "@/components/share/ActionsPopover";
import { ProductType } from "../../types";
import { usePathname } from "next/navigation";
import { Card } from "@/components/ui/card";
import Link from "next/link";
import Image from "next/image";

function AdminProductCard({
  product,

}: {
  product: ProductType;

}) {
  const pathname = usePathname();
  return (
       <Card className="group flex items-center justify-between gap-4 p-3 transition-colors hover:bg-muted/50">
      <Link
        href={`${pathname}/${product.slug}`}
        className="flex min-w-0 flex-1 items-center gap-3"
      >
        <div className="relative size-11 shrink-0 overflow-hidden rounded ring-1 ring-border lg:size-14">
          <Image
            alt={product.photo}
            fill
            sizes="(min-width: 1024px) 56px, 44px"
            className="object-cover"
            src={product.photo}
          />
        </div>

        <div className="flex min-w-0 flex-col gap-1">
          <h2 className="truncate font-semibold leading-tight group-hover:underline line-clamp-1">
            {product.name}
          </h2>
          <p className="truncate text-xs text-muted-foreground line-clamp-1">
            {product.category}
          </p>
        </div>
      </Link>

      <div className="flex flex-col justify-end">
        <p className="text-sm font-medium tabular-nums">{product.price} XAF</p>
        <ActionsPopover
          view={`${pathname}/${product.slug}`}
          remove={{
            endpoint: `/products/${product.id}`,
            title: "Product",
          }}
        />
      </div>
    </Card>
  );
}

export default AdminProductCard;
