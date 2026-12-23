export type ModuleKey =
  | "headers"
  | "ssl"
  | "dns"
  | "exposedFiles"
  | "webHygiene";

export interface Finding {
  type?: string;
  severity: "critical" | "high" | "medium" | "low" | "info" | string;
  title: string;
  evidence?: string;
  path?: string;
  recommendation?: string;
  locked?: boolean;
}

export interface ModuleResult {
  score: number;
  findings: Finding[];
}

export interface Scan {
  scanId: string;
  target: string;
  hostname?: string;
  status: string;
  overallScore: number;
  grade: string;
  isUnlocked: boolean;
  paymentStatus?: string;
  scannedAt?: string;
  results: Partial<Record<ModuleKey, ModuleResult>>;
}

export interface Payment {
  orderId?: string;
  snapToken?: string;
  redirectUrl?: string;
  bypassed?: boolean;
  isUnlocked?: boolean;
  message?: string;
}

declare global {
  interface Window {
    snap?: {
      pay: (
        snapToken: string,
        callbacks?: {
          onSuccess?: (result?: unknown) => void;
          onPending?: (result?: unknown) => void;
          onError?: (result?: unknown) => void;
          onClose?: () => void;
        }
      ) => void;
    };
  }
}