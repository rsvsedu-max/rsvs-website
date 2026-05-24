import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { EmptyState } from "@/components/ui/EmptyState";
import { getStudentPayments } from "@/lib/data/student";
import { requireStudent } from "@/lib/auth";
import { formatDate } from "@/lib/utils";
import type { Payment } from "@/types/student";

export const metadata = { title: "Fees & Payments" };

function statusVariant(status: Payment["status"]) {
  if (status === "paid") return "default" as const;
  if (status === "overdue") return "important" as const;
  return "accent" as const;
}

export default async function FeesPage() {
  const profile = await requireStudent();
  const payments = await getStudentPayments(profile.id);

  const totalPending = payments
    .filter((p) => p.status !== "paid")
    .reduce((s, p) => s + Number(p.amount), 0);
  const totalPaid = payments
    .filter((p) => p.status === "paid")
    .reduce((s, p) => s + Number(p.amount), 0);

  return (
    <div className="mx-auto max-w-5xl">
      <h1 className="font-display text-2xl font-bold sm:text-3xl">Fees & Payments</h1>
      <p className="mt-2 text-muted">Track fee installments and payment status.</p>

      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        <Card hover={false} className="p-5">
          <p className="text-xs font-medium uppercase text-muted">Total pending</p>
          <p className="mt-1 font-display text-2xl font-bold text-accent-dark">
            ₹{totalPending.toLocaleString("en-IN")}
          </p>
        </Card>
        <Card hover={false} className="p-5">
          <p className="text-xs font-medium uppercase text-muted">Total paid</p>
          <p className="mt-1 font-display text-2xl font-bold text-primary">
            ₹{totalPaid.toLocaleString("en-IN")}
          </p>
        </Card>
      </div>

      <div className="mt-8">
        {payments.length === 0 ? (
          <EmptyState
            title="No fee records"
            description="Fee entries will appear here once added by the institute."
          />
        ) : (
          <ul className="space-y-3">
            {payments.map((payment) => (
              <li key={payment.id}>
                <Card hover={false} className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-medium text-foreground">{payment.title}</h3>
                      <Badge variant={statusVariant(payment.status)}>
                        {payment.status}
                      </Badge>
                    </div>
                    <p className="mt-1 text-sm text-muted">
                      {payment.due_date && <>Due: {formatDate(payment.due_date)}</>}
                      {payment.paid_at && <> · Paid: {formatDate(payment.paid_at)}</>}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-display text-xl font-bold text-primary">
                      ₹{Number(payment.amount).toLocaleString("en-IN")}
                    </span>
                    {payment.invoice_url && (
                      <a
                        href={payment.invoice_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm font-medium text-primary hover:underline"
                      >
                        Invoice
                      </a>
                    )}
                  </div>
                </Card>
              </li>
            ))}
          </ul>
        )}
      </div>

      <p className="mt-6 text-sm text-muted">
        For payment queries, contact the accounts office at the institute.
      </p>
    </div>
  );
}
