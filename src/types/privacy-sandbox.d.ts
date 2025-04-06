/**
 * Type declarations for Chrome Privacy Sandbox APIs
 * @see https://developer.chrome.com/docs/privacy-sandbox/
 */

interface FeaturePolicy {
  allowsFeature(feature: string, origin?: string): boolean;
  allowedFeatures(): string[];
  allowFeature(feature: string, origins?: string[]): void;
  features(): string[];
  getAllowlistForFeature(feature: string): string[];
}

interface Document {
  featurePolicy?: FeaturePolicy;
  requestStorageAccess(): Promise<void>;
  hasStorageAccess(): Promise<boolean>;
}

interface WindowEventMap {
  'cookiechange': Event;
}

interface CookieStore extends EventTarget {
  get(options?: { name?: string; url?: string }): Promise<CookieListItem | null>;
  getAll(options?: { name?: string; url?: string }): Promise<CookieListItem[]>;
  set(options: CookieInit): Promise<null>;
  delete(options: { name: string; url?: string }): Promise<null>;
}

interface CookieInit {
  name: string;
  value: string;
  expires?: number | Date;
  domain?: string;
  path?: string;
  sameSite?: 'strict' | 'lax' | 'none';
  partitioned?: boolean;
  secure?: boolean;
}

interface CookieListItem {
  name: string;
  value: string;
  domain: string;
  path: string;
  expires: number | null;
  secure: boolean;
  sameSite: 'strict' | 'lax' | 'none';
  partitioned?: boolean;
}

// Privacy Sandbox APIs
interface Window {
  cookieStore?: CookieStore;
  gtag?: (...args: any[]) => void;
  
  // Attribution Reporting API
  attributionReporting?: {
    getSourceRegistrationOptions(): Promise<object[]>;
    getTriggerRegistrationOptions(): Promise<object[]>;
  };
  
  // Topics API
  browsingTopics?: () => Promise<string[]>;
  
  // Shared Storage API
  sharedStorage?: {
    run(operation: string, options?: any): Promise<void>;
    set(key: string, value: string): Promise<void>;
    get(key: string): Promise<string | undefined>;
    delete(key: string): Promise<void>;
    clear(): Promise<void>;
  };
  
  // CHIPS (Cookies Having Independent Partitioned State)
  document?: Document & {
    createCookie(name: string, value: string, options?: {
      partitioned?: boolean;
      expires?: Date | string;
      domain?: string;
      path?: string;
      secure?: boolean;
      sameSite?: 'strict' | 'lax' | 'none';
    }): void;
  };
} 