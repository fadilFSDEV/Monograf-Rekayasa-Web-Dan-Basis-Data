import { lazy, Suspense } from 'react';
import { NEW_PHASE_SIMULATOR_MAP } from '../../data/legacyIdMap';
import type { PhaseId, SimulatorId } from '../../types';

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
  simulatorId?: SimulatorId;
  phaseId?: PhaseId;
  onInteract: () => void;
}

function resolveSimulatorId(
  simulatorId?: SimulatorId,
  phaseId?: PhaseId
): SimulatorId | undefined {
  if (simulatorId) return simulatorId;
  if (phaseId !== undefined) return NEW_PHASE_SIMULATOR_MAP[phaseId];
  return undefined;
}

export function PhaseSimulatorHost({
  simulatorId,
  phaseId,
  onInteract,
}: PhaseSimulatorHostProps) {
  const resolvedId = resolveSimulatorId(simulatorId, phaseId);
  if (!resolvedId) return null;

  const renderSimulator = () => {
    switch (resolvedId) {
      case 'local-setup':
        return <Phase0LocalSetupSimulator onInteract={onInteract} />;
      case 'http-layout':
        return <Phase1HttpLayoutSimulator onInteract={onInteract} layoutOnly={phaseId === 4} />;
      case 'async-ts':
        return <Phase2AsyncTsSimulator onInteract={onInteract} eventLoopOnly={phaseId === 9} />;
      case 'react-state':
        return <Phase3ReactStateSimulator onInteract={onInteract} basicStateOnly={phaseId === 11} />;
      case 'rest-api':
        return <Phase4RestApiSimulator onInteract={onInteract} expressInMemoryOnly={phaseId === 13} />;
      case 'postgres-acid':
        return <Phase5PostgresAcidSimulator onInteract={onInteract} />;
      case 'auth-security':
        return <Phase6AuthSecuritySimulator onInteract={onInteract} />;
      case 'ecosystem-webhook':
        return <Phase7EcosystemWebhookSimulator onInteract={onInteract} />;
      case 'debug-deploy':
        return <Phase8DebugDeploySimulator onInteract={onInteract} />;
      case 'ai-audit':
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
