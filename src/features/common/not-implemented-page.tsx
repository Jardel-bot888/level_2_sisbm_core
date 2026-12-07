import { PageHeader } from "@/components/page-header";
import { EmptyState } from "@/components/query-state";

export function NotImplementedPage({ title, description }: { title: string; description: string }) {
  return (
    <div className="flex flex-col gap-4 md:gap-6">
      <PageHeader title={title} description={description} />
      <EmptyState
        title="Page pas encore implémentée"
        description="Cette rubrique sera développée dans une prochaine étape."
      />
    </div>
  );
}
