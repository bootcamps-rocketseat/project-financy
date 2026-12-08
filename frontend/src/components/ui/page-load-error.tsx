import { Button } from "@/components/ui/button";

export function PageLoadError({ message, retry, isRetrying }: {
  message: string;
  retry: () => void;
  isRetrying: boolean;
}) {
  return (
    <div className="flex flex-1 items-center justify-center px-4 py-8 text-center">
      <div className="flex flex-wrap items-center justify-center gap-3">
        <p role="alert" className="text-sm text-red-dark sm:text-base">{message}</p>
        <Button variant="outline" size="sm" disabled={isRetrying} onClick={retry}>
          {isRetrying ? "Carregando…" : "Tentar novamente"}
        </Button>
      </div>
    </div>
  );
}
