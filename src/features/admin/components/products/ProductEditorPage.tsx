"use client";

import { useState } from "react";
import Link from "next/link";
import { AdminPageHeader } from "../shared/AdminPageHeader";
import { LoopProductForm } from "./LoopProductForm";
import { TutorialProductForm } from "./TutorialProductForm";
import { EditLoopProductForm } from "./EditLoopProductForm";
import { AudioPreviewManagement } from "./AudioPreviewManagement";

type ProductKind = "loop" | "tutorial";

type EditableProduct = {
  id: string;
  type: "LOOP" | "TUTORIAL";
  title: string;
  slug: string;
  description: string;
  bpm: number | null;
  musicalKey: string | null;
  audioFormat: string | null;
  thumbnailUrl: string | null;
  prices: { currency: string; amount: string }[];
  audioPreview: {
    originalAudioUploaded: boolean;
    generatedPreviewAvailable: boolean;
    previewStartSeconds: number | null;
    previewDurationSeconds: number | null;
    approvedAt: string | null;
  };
};

export function ProductEditorPage({
  id,
  product,
}: {
  id?: string;
  product?: EditableProduct;
}) {
  const [kind, setKind] = useState<ProductKind>("loop");

  if (id)
    return product?.type === "LOOP" ? (
      <>
        <AdminPageHeader
          title="Edit product"
          description="Update the draft loop details and pricing."
        />
        <EditLoopProductForm product={product} />
        <AudioPreviewManagement productId={product.id} {...product.audioPreview} />
      </>
    ) : (
      <>
        <AdminPageHeader
          title="Edit product"
          description="Only draft loop products are editable here."
        />
        <Link className="admin-secondary-button" href="/admin/products">
          Back to products
        </Link>
      </>
    );

  return (
    <>
      <AdminPageHeader
        title="New product"
        description="Create a loop or tutorial draft for your store."
      />
      <div
        className="admin-product-type-switch"
        role="group"
        aria-label="Choose product type">
        <button
          type="button"
          className={kind === "loop" ? "is-active" : ""}
          aria-pressed={kind === "loop"}
          onClick={() => setKind("loop")}>
          + New Loop
        </button>
        <button
          type="button"
          className={kind === "tutorial" ? "is-active" : ""}
          aria-pressed={kind === "tutorial"}
          onClick={() => setKind("tutorial")}>
          + New Tutorial
        </button>
      </div>
      {kind === "loop" ? <LoopProductForm /> : <TutorialProductForm />}
    </>
  );
}
