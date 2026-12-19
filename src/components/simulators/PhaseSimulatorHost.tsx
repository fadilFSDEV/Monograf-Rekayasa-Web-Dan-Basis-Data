import { lazy, Suspense } from 'react';
import type { PhaseId } from '../../types';

const Phase0LocalSetupSimulator = lazy(() =>
  import('./Phase0LocalSetupSimulator').then((m) => ({ default: m.Phase0LocalSetupSimulator }))
);
const Phase1HttpLayoutSimulator = lazy(() =>
  import('./Phase1HttpLayoutSimulator').then((m) => ({ default: m.Phase1HttpLayoutSimulator }))
);
const Phase2AsyncTsSimulator = lazy(() =>
  import('./Phase2AsyncTsSimulator').then((m) => ({ default: m.Phase2AsyncTsSimulator }))
);
const Phase3ReactStateSimulator = lazy(() =>
  import('./Phase3ReactStateSimulator').then((m) => ({ default: m.Phase3ReactStateSimulator }))
);
const Phase4RestApiSimulator = lazy(() =>
  import('./Phase4RestApiSimulator').then((m) => ({ default: m.Phase4RestApiSimulator }))
);
const Phase5PostgresAcidSimulator = lazy(() =>
  import('./Phase5PostgresAcidSimulator').then((m) => ({ default: m.Phase5PostgresAcidSimulator }))
);
const Phase6AuthSecuritySimulator = lazy(() =>
  import('./Phase6AuthSecuritySimulator').then((m) => ({ default: m.Phase6AuthSecuritySimulator }))
);
const Phase7EcosystemWebhookSimulator = lazy(() =>
  import('./Phase7EcosystemWebhookSimulator').then((m) => ({
    default: m.Phase7EcosystemWebhookSimulator,
  }))
);
const Phase8DebugDeploySimulator = lazy(() =>
  import('./Phase8DebugDeploySimulator').then((m) => ({ default: m.Phase8DebugDeploySimulator }))
);
const Phase9AiAuditSimulator = lazy(() =>
  import('./Phase9AiAuditSimulator').then((m) => ({ default: m.Phase9AiAuditSimulator }))
);

interface PhaseSimulatorHostProps {
  phaseId: PhaseId;
  onInteract: () => void;
}

export function PhaseSimulatorHost({ phaseId, onInteract }: PhaseSimulatorHostProps) {
  const renderSimulator = () => {
    switch (phaseId) {
      case 0:
        return <Phase0LocalSetupSimulator onInteract={onInteract} />;
      case 1:
        return <Phase1HttpLayoutSimulator onInteract={onInteract} />;
      case 2:
        return <Phase2AsyncTsSimulator onInteract={onInteract} />;
      case 3:
        return <Phase3ReactStateSimulator onInteract={onInteract} />;
      case 4:
        return <Phase4RestApiSimulator onInteract={onInteract} />;
      case 5:
        return <Phase5PostgresAcidSimulator onInteract={onInteract} />;
      case 6:
        return <Phase6AuthSecuritySimulator onInteract={onInteract} />;
      case 7:
        return <Phase7EcosystemWebhookSimulator onInteract={onInteract} />;
      case 8:
        return <Phase8DebugDeploySimulator onInteract={onInteract} />;
      case 9:
        return <Phase9AiAuditSimulator onInteract={onInteract} />;
    }
  };

  return (
    <Suspense
      fallback={
        <div className="py-10 text-center font-mono text-xs text-app-muted">
          Memuat simulator interaktif...
        </div>
      }
    >
      {renderSimulator()}
    </Suspense>
  );
}
