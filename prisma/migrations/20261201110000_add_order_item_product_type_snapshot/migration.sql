-- The Stage 1 OrderItem table is empty; preserve required product-type snapshots for every checkout item.
ALTER TABLE "OrderItem" ADD COLUMN "productType" "ProductType" NOT NULL;
