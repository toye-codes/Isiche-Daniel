import Link from "next/link";
import { AdminPageHeader } from "../shared/AdminPageHeader";
import { EmptyState } from "../shared/EmptyState";
import { IntegrationNotice } from "../shared/IntegrationNotice";

export function ProductsPage() { return <><AdminPageHeader title="Products" description="Manage your guitar loops and tutorials from one place." action={<Link className="admin-button" href="/admin/products/new">＋ New product</Link>} /><IntegrationNotice title="Product storage is not connected" detail="Product creation and publishing are disabled until a persistent product service and secure media storage are configured." /><div className="admin-panel"><div className="admin-toolbar"><input className="admin-search" type="search" placeholder="Search products" aria-label="Search products" disabled /><span className="admin-muted">All types · All statuses</span></div><EmptyState title="No products to display" detail="Connect product persistence to manage loops and tutorials. Drafts and archived items will stay out of the public store." /></div></>; }
