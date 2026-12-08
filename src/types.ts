/*
 * Copyright 2026, Salesforce, Inc.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *     http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */
import { Env } from '@salesforce/kit';
import { Connection as O11yConnection, FalconUploadOptions } from '@salesforce/o11y-reporter';

export type Properties = {
  [key: string]: string;
};

export type Measurements = {
  [key: string]: number;
};

export type Attributes = {
  [key: string]: string | number | boolean | null | undefined;
};

/**
 * Basic type for O11y schema objects.
 * Schemas from o11y_schema package are objects that define the structure
 * for telemetry events. This type enforces that a schema must be an object
 * (not a primitive, null, or undefined).
 */
export type O11ySchema = Record<string, unknown>;

/**
 * PDP Product Feature Taxonomy (PFT) event sent via O11y.
 */
export type PdpEvent = {
  /**
   * Unique identifier for the event. Follows this naming convention:
   * `<object>.<action>`
   *
   * object = Specific object within the Product Feature that give us context around the action in lowerCamelCase format.
   * Note: The object name can include context around the Product Feature (eg. slackforceMessage).
   * Examples: calculatedInsightsRecord,checkoutPaymentmethod, slackforceMessage, promptBuilderTemplate
   *
   * action = Action the user takes in past tense. This should only be ONE word, in lower case
   * Examples: processed, selected, sent, saved
   */
  eventName: `${string}.${string}`;
  /**
   * Product Feature ID from GUS.
   *
   * Examples:
   * Salesforce CLI = aJCEE0000000mHP4AY
   * Salesforce Extensions for VS Code = aJCEE0000000mLm4AI
   */
  productFeatureId: `aJC${string}`;
  /**
   * Populate this if there is a unique component with your Event for which a distinct count would be a relevant metric
   * E.g., CLI plugin command name (<pluginName.commandName>) or ext command name.
   */
  componentId?: string;
  /**
   * Populate this if there is a unique quantity with your Event for which a sum would be a relevant metric for your
   * Product Feature. E.g., rowsProcessed → total Rows processed for Data Streams.
   */
  eventVolume?: number;
  /**
   * Use this field to specify the name of your flexible attribute (eg. experimentId, buttonColor).
   */
  contextName?: string;
  /**
   * Use this field to specify the value of your flexible attribute (eg. exp_123, green).
   */
  contextValue?: string;
};

/**
 * Batching configuration for O11y telemetry
 *
 * Batching is enabled by default. Set enableAutoBatching to false to disable batching
 * and upload events immediately after each event.
 */
export type O11yBatchingConfig = {
  /**
   * Enable automatic batching of events (default: true)
   * Set to false to disable batching and upload events immediately after each event.
   * If not specified, batching is enabled by default.
   */
  enableAutoBatching?: boolean;
  /**
   * Periodic flush interval in milliseconds (default: 30000)
   */
  flushInterval?: number;
  /**
   * Buffer size threshold in bytes before triggering upload (default: 50000 = 50KB)
   */
  thresholdBytes?: number;
  /**
   * Threshold check interval in milliseconds (default: 2000 = 2s). Lower values catch threshold violations faster but use more CPU
   */
  checkInterval?: number;
  /**
   * Enable shutdown hooks (default: true)
   */
  enableShutdownHook?: boolean;
  /**
   * Enable beforeExit hook (default: true). Note: beforeExit won't fire for STDIO servers where stdin stays open
   */
  enableBeforeExitHook?: boolean;
};

/**
 * Application Insights auto-collectors. These are armed by `TelemetryReporter.start()`.
 *
 * `exceptions` is ON by default so crashes in long-running processes are still captured. Every other
 * collector is OFF unless set to true here. The underlying applicationinsights SDK defaults most of
 * them to ON, which makes long-running processes (servers, MCP servers, language servers) emit
 * telemetry nobody asked for: perf counters every 60s, a heartbeat every 15 minutes, and every
 * outbound HTTP call (including customer hostnames).
 *
 * Explicit sends (sendTelemetryEvent, sendTelemetryException, sendTelemetryTrace, sendTelemetryMetric)
 * are not affected.
 */
export type AutoCollectOptions = {
  /** Uncaught exceptions and unhandled rejections (AppExceptions). Default: true. */
  exceptions?: boolean;
  /** CPU, memory and request-rate perf counters on a 60s timer (AppPerformanceCounters). */
  performance?: boolean;
  /** Native GC, event loop and heap metrics (AppMetrics). Also requires applicationinsights-native-metrics. */
  extendedMetrics?: boolean;
  /** Pre-aggregated standard metrics (AppMetrics). */
  preAggregatedMetrics?: boolean;
  /** Heartbeat on a 15 minute timer (AppMetrics, name HeartbeatState). */
  heartbeat?: boolean;
  /** Incoming HTTP requests (AppRequests). */
  requests?: boolean;
  /** Outgoing HTTP and other dependency calls (AppDependencies). */
  dependencies?: boolean;
  /** console.log, console.warn and console.error output (AppTraces). */
  console?: boolean;
  /** Third-party loggers such as bunyan and winston (AppTraces). */
  externalLoggers?: boolean;
};

export type TelemetryOptions = {
  project: string;
  key: string;
  commonProperties?: Properties;
  /**
   * Optional getConnection function used at upload time to resolve endpoint and token from the current org.
   * If getConnection is missing or fails, uploads use the static o11yUploadEndpoint (no auth).
   * E.g.,
   * ```
   * Connection.create({
   *   authInfo: await AuthInfo.create({ username: 'myAdminUsername' })
   * })
   * ```
   * or
   * ```
   * WorkspaceContextUtil.getInstance().getConnection()
   * ```
   */
  getConnectionFn?: () => Promise<O11yConnection>;
  contextTags?: Properties;
  env?: Env;
  gdprSensitiveKeys?: string[];
  userId?: string;
  sessionId?: string;
  waitForConnection?: boolean;
  o11yUploadEndpoint?: string;
  /**
   * Optional path appended to the org instance URL for the dynamic endpoint.
   * Default: /services/data/v65.0/connect/proxy/ui-telemetry.
   */
  dynamicO11yUploadEndpoint?: string;
  enableO11y?: boolean;
  enableAppInsights?: boolean;
  /**
   * Application Insights auto-collectors armed by start(). Only exceptions is on by default.
   * See AutoCollectOptions.
   */
  autoCollect?: AutoCollectOptions;
  // O11y-specific options
  extensionName?: string; // For O11yReporter, defaults to project if not provided
  /**
   * Optional PROCESS-level O11y application name (the CoreEnvelope `appName`).
   *
   * When omitted, telemetry defaults it to `extensionName`, so events are labeled with this
   * consumer's name (e.g. "salesforce-cli") instead of o11y-reporter's generic
   * "o11y-reporter-extensions" default. Supply an explicit value only for a co-hosted process
   * where several extensions share one o11y client (e.g. the VS Code Extension Pack): `appName`
   * is process-level first-writer-wins, so it cannot vary per consumer there — per-consumer
   * identity always rides on `extensionName` (the o11y `loggerName`) regardless.
   */
  appName?: string;
  /**
   * Batching configuration for O11y telemetry
   * Batching is enabled by default. Set o11yBatching.enableAutoBatching to false to disable batching
   * and upload events immediately after each event.
   */
  o11yBatching?: O11yBatchingConfig;
  /**
   * Opt-in Falcon publishing configuration for O11y telemetry.
   *
   * When supplied (and enableO11y is true), Falcon becomes the selected upload destination for this
   * consumer; otherwise the existing org-connection / static-endpoint path is used unchanged.
   * Carries the Falcon apiKey, an optional environment ("dev" | "prod", defaults to "dev"), and
   * consumer-supplied endpoints/endpoint. Never hardcode or log the apiKey.
   */
  falcon?: FalconUploadOptions;
};
