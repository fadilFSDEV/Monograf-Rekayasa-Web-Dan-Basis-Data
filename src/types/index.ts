export type PhaseId = number;

export type PhaseStatus = 'ready' | 'partial' | 'draft';

export type PhaseEdition = 'new' | 'migrated';

export type BlockId = 'A' | 'B' | 'C' | 'D' | 'E' | 'F';

export type SimulatorId =
  | 'local-setup'
  | 'http-layout'
  | 'async-ts'
  | 'react-state'
  | 'rest-api'
  | 'postgres-acid'
  | 'auth-security'
  | 'ecosystem-webhook'
  | 'debug-deploy'
  | 'ai-audit';

export interface CurriculumBlockMeta {
  id: BlockId;
  title: string;
  subtitle: string;
  phaseRangeLabel: string;
}

export type WorkspaceTab = 'lesson' | 'challenge' | 'scratch' | 'lab' | 'quiz';

export type AppView = 'home' | 'workspace' | 'transcript';

export interface LessonTable {
  caption?: string;
  headers: string[];
  rows: string[][];
}

export interface DissectedLine {
  code: string;
  syntaxFocus: string;
  explanation: string;
  whyUsed: string;
}

export interface DissectedCodeBlock {
  title: string;
  language: string;
  caption?: string;
  lines: DissectedLine[];
}

export interface PitfallItem {
  title: string;
  mistake: string;
  industryFix: string;
}

export interface ArchitectureComponentItem {
  component: string;
  purpose: string;
}

export interface SubmoduleArchitectureBlueprint {
  whatWeBuild: string;
  whyArchitecturally: string;
  componentsNeeded: ArchitectureComponentItem[];
}

export interface GlossaryItem {
  term: string;
  plainMeaning: string;
}

export interface BeginnerSubmoduleGuide {
  plainExplanation: string;
  reassurance?: string;
  glossary: GlossaryItem[];
}

export type PracticeDifficulty = 1 | 2 | 3;

export interface PracticeExercise {
  id: string;
  title: string;
  instruction: string;
  difficulty: PracticeDifficulty;
  language?: 'javascript' | 'typescript';
  starterCode: string;
  expectedOutput: string[];
  alternativeExpectedOutputs?: string[][];
  hideExpectedOutput?: boolean;
  hints: string[];
  solution: string;
}

export interface SubModule {
  id: string;
  code: string;
  title: string;
  summary: string;
  estimatedMinutes: number;
  beginnerGuide?: BeginnerSubmoduleGuide;
  architectureBlueprint?: SubmoduleArchitectureBlueprint;
  windowsPowerShellNote?: string;
  paragraphs: string[];
  analogy?: string;
  bullets?: string[];
  table?: LessonTable;
  dissectedCode: DissectedCodeBlock;
  exercises?: PracticeExercise[];
  pitfalls?: PitfallItem[];
  includeSimulator?: boolean;
}

export interface CodeBlank {
  id: string;
  placeholder: string;
  acceptedAnswers: string[];
  hint: string;
  widthCh?: number;
}

export type CodeLinePart =
  | { type: 'text'; value: string }
  | { type: 'blank'; blankId: string };

export interface CodeLine {
  lineNumber: number;
  parts: CodeLinePart[];
}

export interface CodeChallenge {
  title: string;
  fileName: string;
  language: string;
  context: string;
  lines: CodeLine[];
  blanks: Record<string, CodeBlank>;
  expectedOutput: string[];
}

export interface ScratchRubricRule {
  id: string;
  label: string;
  anyPatterns: string[];
  allPatterns?: string[];
  /** Setiap grup wajib cocok minimal satu pola (AND antar grup, OR di dalam grup). */
  patternGroups?: string[][];
  /** Semua pola regex (case-insensitive) wajib cocok. */
  allRegexPatterns?: string[];
  forbiddenPatterns?: string[];
}

export interface GuidedScratchStep {
  stepNumber: number;
  title: string;
  instruction: string;
  whyItMatters: string;
  syntaxTip: string;
  ruleIds: string[];
}

export interface ScratchMission {
  title: string;
  milestoneName: string;
  scenario: string;
  fileName: string;
  runnableInSandbox?: boolean;
  requirements: string[];
  guidedSteps: GuidedScratchStep[];
  starterCode: string;
  solutionCode: string;
  rules: ScratchRubricRule[];
  expectedOutput: string[];
}

export interface LabCodeSnippet {
  filePath: string;
  language: string;
  code: string;
  actionLabel?: 'BUAT FILE BARU' | 'TIMPA SELURUH ISI FILE' | 'TAMBAHKAN DI BAGIAN BAWAH';
  instruction?: string;
}

export interface LabCommandBreakdown {
  command: string;
  meaning: string;
}

export interface LabTerminalBlock {
  label: string;
  shellType?: 'powershell' | 'psql-interactive' | 'bash';
  command: string;
  warningNote?: string;
  breakdowns?: LabCommandBreakdown[];
}

export interface LabAlternativeTerminal {
  primaryLabel: string;
  secondaryLabel: string;
  command: string;
  breakdowns?: LabCommandBreakdown[];
}

export interface LabAlternativeTrack {
  primaryLabel: string;
  secondaryLabel: string;
  secondaryTerminalBlocks: LabTerminalBlock[];
  secondaryFileSnippets?: LabCodeSnippet[];
}

export interface LabArchitectureOverview {
  whatWeBuild: string;
  whyItMatters: string;
  flowSummary: string;
  components: ArchitectureComponentItem[];
}

export interface HandsOnLabStep {
  id: string;
  title: string;
  goal: string;
  whyArchitecturally?: string;
  terminalCommand?: string;
  commandBreakdowns?: LabCommandBreakdown[];
  terminalBlocks?: LabTerminalBlock[];
  alternativeTerminal?: LabAlternativeTerminal;
  alternativeTrack?: LabAlternativeTrack;
  fileSnippet?: LabCodeSnippet;
  fileSnippets?: LabCodeSnippet[];
  practicalTips?: string[];
  verification: string;
}

export interface LabTroubleshootingItem {
  errorSignature: string;
  cause: string;
  fix: string;
}

export interface HandsOnLab {
  title: string;
  subtitle: string;
  projectFolderStatus: string;
  folderTree: string;
  architectureOverview?: LabArchitectureOverview;
  prerequisites: string[];
  steps: HandsOnLabStep[];
  troubleshooting: LabTroubleshootingItem[];
}

export interface QuizQuestion {
  id: string;
  question: string;
  codeSnippet?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface SubModuleMeta {
  id: string;
  code: string;
  title: string;
}

export interface PhaseMeta {
  id: PhaseId;
  blockId: BlockId;
  status: PhaseStatus;
  edition?: PhaseEdition;
  layer: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  estimatedMinutes: number;
  posMilestone: string;
  hasSimulator: boolean;
  simulatorId?: SimulatorId;
  submoduleCount: number;
  labStepCount: number;
  quizCount: number;
  submodules: SubModuleMeta[];
}

export interface PhaseModule {
  id: PhaseId;
  blockId: BlockId;
  status: PhaseStatus;
  layer: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  estimatedMinutes: number;
  posMilestone: string;
  objectives: string[];
  simulatorId?: SimulatorId;
  simulatorTitle?: string;
  simulatorSubtitle?: string;
  submodules: SubModule[];
  challenge: CodeChallenge;
  scratchMission: ScratchMission;
  handsOnLab: HandsOnLab;
  quiz: QuizQuestion[];
}

export interface RawPhaseModule extends Omit<PhaseModule, 'handsOnLab' | 'status'> {
  status?: PhaseStatus;
  handsOnLab?: HandsOnLab;
}

export interface ChallengeProgress {
  answers: Record<string, string>;
  score: number;
  passed: boolean;
}

export interface ScratchProgress {
  code: string;
  score: number;
  passed: boolean;
}

export interface QuizProgress {
  bestScore: number;
  completed: boolean;
  lastAnswers: Record<string, number>;
}

export interface PracticeExerciseProgress {
  code: string;
  attempts: number;
  passed: boolean;
  lastOutput?: string[];
}

export interface PhaseProgress {
  lessonRead: boolean;
  completedSubmodules: string[];
  simulatorExplored: boolean;
  challenge: ChallengeProgress;
  scratch: ScratchProgress;
  exercises?: Record<string, PracticeExerciseProgress>;
  completedLabSteps: string[];
  quiz: QuizProgress;
  notes: string;
}

export interface MasteryProgressState {
  version: number;
  activePhaseId: PhaseId;
  activeSubmoduleId: string;
  activeTab: WorkspaceTab;
  phases: Record<PhaseId, PhaseProgress>;
}
