import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { buildProductSegment } from "@/lib/product-url";
import { AdminPageHeader } from "../shared/AdminPageHeader";
import { ProductRowActions } from "./ProductRowActions";

export async function ProductsPage() {
  const products = await prisma.product.findMany({
    orderBy: { updatedAt: "desc" },
  });

  const prices = products.length
    ? await prisma.productPrice.findMany({
        where: { productId: { in: products.map((product) => product.id) } },
        orderBy: { currency: "asc" },
      })
    : [];

  const pricesByProduct = new Map<string, typeof prices>();

  for (const price of prices) {
    const productPrices = pricesByProduct.get(price.productId) ?? [];
    productPrices.push(price);
    pricesByProduct.set(price.productId, productPrices);
  }

  return (
    <>
      <AdminPageHeader
        title="Products"
        description="Manage your guitar loops and tutorials."
        action={
          <Link className="admin-button" href="/admin/products/new">
            + New Product
          </Link>
        }
      />

      <div className="admin-panel">
        <div className="admin-toolbar">
          <span className="admin-muted">{products.length} products</span>
          <span className="admin-muted">New products start as drafts</span>
        </div>

        {products.length ? (
          <div className="admin-product-list">
            {products.map((product) => {
              const productPrices = pricesByProduct.get(product.id) ?? [];

              const detail =
                product.type === "LOOP"
                  ? `${product.bpm ?? "—"} BPM · ${product.musicalKey ?? "Key not set"}`
                  : `${product.skillLevel ?? "Skill level not set"} · Tutorial`;

              // Convert Prisma Decimal values before passing to the Client Component.
              const clientProduct = {
                ...product,
                previewStartSeconds:
                  product.previewStartSeconds?.toNumber() ?? null,
                previewDurationSeconds:
                  product.previewDurationSeconds?.toNumber() ?? null,
                previewReadyForApproval:
                  product.type === "LOOP" &&
                  product.status === "DRAFT" &&
                  Boolean(product.audioPreviewPath) &&
                  product.audioPreviewApprovedAt === null &&
                  (!product.previewGenerationLeaseUntil ||
                    product.previewGenerationLeaseUntil <= new Date()),
              };

              return (
                <article className="admin-product-row" key={product.id}>
                  <div>
                    <strong>{product.title}</strong>

                    <small>
                      /{buildProductSegment(product.title, product.id)} · {detail}
                    </small>

                    <small>
                      {product.type === "LOOP"
                        ? product.audioDownloadPath
                          ? "Audio uploaded"
                          : "Audio not uploaded"
                        : product.tutorialUrl || "Tutorial URL not set"}
                    </small>
                  </div>

                  <span>
                    {productPrices
                      .map(
                        (price) =>
                          `${price.currency} ${price.amount.toString()}`,
                      )
                      .join(" · ") || "No price"}
                  </span>

                  <span
                    className={
                      product.status === "PUBLISHED"
                        ? "admin-status-published"
                        : "admin-muted"
                    }>
                    {product.status}
                  </span>

                  <ProductRowActions
                    product={clientProduct}
                    prices={productPrices.map((price) => ({
                      currency: price.currency,
                      amount: price.amount.toString(),
                    }))}
                  />
                </article>
              );
            })}
          </div>
        ) : (
          <div className="admin-empty-state">
            <strong>No products yet</strong>
            <p>Create a loop or tutorial draft to get started.</p>
          </div>
        )}
      </div>
    </>
  );
}
