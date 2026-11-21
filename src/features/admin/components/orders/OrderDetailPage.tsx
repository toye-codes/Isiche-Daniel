import { AdminPageHeader } from "../shared/AdminPageHeader";
import { IntegrationNotice } from "../shared/IntegrationNotice";
export function OrderDetailPage() { return <><AdminPageHeader title="Order details" description="Inspect payment and digital delivery information." /><IntegrationNotice title="Order details are unavailable" detail="Connect the order service to load customer, transaction and delivery records securely." /></>; }
