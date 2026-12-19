import type { PhaseId } from '../../types';
import { Phase0LocalSetupSimulator } from './Phase0LocalSetupSimulator';
import { Phase1HttpLayoutSimulator } from './Phase1HttpLayoutSimulator';
import { Phase2AsyncTsSimulator } from './Phase2AsyncTsSimulator';
import { Phase3ReactStateSimulator } from './Phase3ReactStateSimulator';
import { Phase4RestApiSimulator } from './Phase4RestApiSimulator';
import { Phase5PostgresAcidSimulator } from './Phase5PostgresAcidSimulator';
import { Phase6AuthSecuritySimulator } from './Phase6AuthSecuritySimulator';
import { Phase7EcosystemWebhookSimulator } from './Phase7EcosystemWebhookSimulator';
import { Phase8DebugDeploySimulator } from './Phase8DebugDeploySimulator';
import { Phase9AiAuditSimulator } from './Phase9AiAuditSimulator';

interface PhaseSimulatorHostProps {
  phaseId: PhaseId;
  onInteract: () => void;
}

export function PhaseSimulatorHost({ phaseId, onInteract }: PhaseSimulatorHostProps) {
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
}
