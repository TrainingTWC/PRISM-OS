/* eslint-disable */
/**
 * Generated `api` utility.
 *
 * THIS CODE IS AUTOMATICALLY GENERATED.
 *
 * To regenerate, run `npx convex dev`.
 * @module
 */

import type * as analytics from "../analytics.js";
import type * as auth from "../auth.js";
import type * as authActions from "../authActions.js";
import type * as billing_admin from "../billing/admin.js";
import type * as billing_assignments from "../billing/assignments.js";
import type * as billing_capabilities from "../billing/capabilities.js";
import type * as billing_gate from "../billing/gate.js";
import type * as billing_invoices from "../billing/invoices.js";
import type * as billing_pricing from "../billing/pricing.js";
import type * as billing_seedAndMigrate from "../billing/seedAndMigrate.js";
import type * as billing_trial from "../billing/trial.js";
import type * as billing_types from "../billing/types.js";
import type * as billing_usage from "../billing/usage.js";
import type * as calendar from "../calendar.js";
import type * as calendarReminders from "../calendarReminders.js";
import type * as companies from "../companies.js";
import type * as contentScope from "../contentScope.js";
import type * as creator_billing from "../creator/billing.js";
import type * as creator_brand360 from "../creator/brand360.js";
import type * as creator_brandAggregator from "../creator/brandAggregator.js";
import type * as creator_brandClient from "../creator/brandClient.js";
import type * as creator_brandHealthChecker from "../creator/brandHealthChecker.js";
import type * as creator_brandHealthCheckerMutations from "../creator/brandHealthCheckerMutations.js";
import type * as creator_brands from "../creator/brands.js";
import type * as creator_dashboard from "../creator/dashboard.js";
import type * as creator_decommission from "../creator/decommission.js";
import type * as creator_impersonation from "../creator/impersonation.js";
import type * as creator_registry from "../creator/registry.js";
import type * as creator_registryInternal from "../creator/registryInternal.js";
import type * as creator_seed from "../creator/seed.js";
import type * as creator_shell from "../creator/shell.js";
import type * as crons from "../crons.js";
import type * as dashboardMigrations from "../dashboardMigrations.js";
import type * as employees from "../employees.js";
import type * as employmentStints from "../employmentStints.js";
import type * as entityIntelligence from "../entityIntelligence.js";
import type * as escalationsNotifier from "../escalationsNotifier.js";
import type * as fileUploads from "../fileUploads.js";
import type * as followUps from "../followUps.js";
import type * as googleMeetSync from "../googleMeetSync.js";
import type * as googleMeetSyncInternal from "../googleMeetSyncInternal.js";
import type * as guestAccess from "../guestAccess.js";
import type * as guestAccessActions from "../guestAccessActions.js";
import type * as http from "../http.js";
import type * as integrationHelpers from "../integrationHelpers.js";
import type * as intelligence from "../intelligence.js";
import type * as intelligenceTools from "../intelligenceTools.js";
import type * as knowledge from "../knowledge.js";
import type * as lib_auditConfig from "../lib/auditConfig.js";
import type * as lib_campusHiring from "../lib/campusHiring.js";
import type * as lib_capaTemplates from "../lib/capaTemplates.js";
import type * as lib_groqEscalationAnalyzer from "../lib/groqEscalationAnalyzer.js";
import type * as lib_programAuthorPrompt from "../lib/programAuthorPrompt.js";
import type * as lib_supabaseTicketWriter from "../lib/supabaseTicketWriter.js";
import type * as lib_toolCache from "../lib/toolCache.js";
import type * as lib_validateRequest from "../lib/validateRequest.js";
import type * as lms from "../lms.js";
import type * as migration from "../migration.js";
import type * as notifications from "../notifications.js";
import type * as osQueries from "../osQueries.js";
import type * as peopleDashboard from "../peopleDashboard.js";
import type * as programAuthorAI from "../programAuthorAI.js";
import type * as programDrafts from "../programDrafts.js";
import type * as programMutations from "../programMutations.js";
import type * as programs from "../programs.js";
import type * as reports from "../reports.js";
import type * as roles from "../roles.js";
import type * as stores from "../stores.js";
import type * as submissionEdits from "../submissionEdits.js";
import type * as submissionMutations from "../submissionMutations.js";
import type * as submissionReviews from "../submissionReviews.js";
import type * as submissions from "../submissions.js";
import type * as tasks from "../tasks.js";
import type * as teamsSync from "../teamsSync.js";
import type * as teamsSyncInternal from "../teamsSyncInternal.js";
import type * as virtualAudit from "../virtualAudit.js";
import type * as virtualAuditAI from "../virtualAuditAI.js";
import type * as widgetData from "../widgetData.js";

import type {
  ApiFromModules,
  FilterApi,
  FunctionReference,
} from "convex/server";

declare const fullApi: ApiFromModules<{
  analytics: typeof analytics;
  auth: typeof auth;
  authActions: typeof authActions;
  "billing/admin": typeof billing_admin;
  "billing/assignments": typeof billing_assignments;
  "billing/capabilities": typeof billing_capabilities;
  "billing/gate": typeof billing_gate;
  "billing/invoices": typeof billing_invoices;
  "billing/pricing": typeof billing_pricing;
  "billing/seedAndMigrate": typeof billing_seedAndMigrate;
  "billing/trial": typeof billing_trial;
  "billing/types": typeof billing_types;
  "billing/usage": typeof billing_usage;
  calendar: typeof calendar;
  calendarReminders: typeof calendarReminders;
  companies: typeof companies;
  contentScope: typeof contentScope;
  "creator/billing": typeof creator_billing;
  "creator/brand360": typeof creator_brand360;
  "creator/brandAggregator": typeof creator_brandAggregator;
  "creator/brandClient": typeof creator_brandClient;
  "creator/brandHealthChecker": typeof creator_brandHealthChecker;
  "creator/brandHealthCheckerMutations": typeof creator_brandHealthCheckerMutations;
  "creator/brands": typeof creator_brands;
  "creator/dashboard": typeof creator_dashboard;
  "creator/decommission": typeof creator_decommission;
  "creator/impersonation": typeof creator_impersonation;
  "creator/registry": typeof creator_registry;
  "creator/registryInternal": typeof creator_registryInternal;
  "creator/seed": typeof creator_seed;
  "creator/shell": typeof creator_shell;
  crons: typeof crons;
  dashboardMigrations: typeof dashboardMigrations;
  employees: typeof employees;
  employmentStints: typeof employmentStints;
  entityIntelligence: typeof entityIntelligence;
  escalationsNotifier: typeof escalationsNotifier;
  fileUploads: typeof fileUploads;
  followUps: typeof followUps;
  googleMeetSync: typeof googleMeetSync;
  googleMeetSyncInternal: typeof googleMeetSyncInternal;
  guestAccess: typeof guestAccess;
  guestAccessActions: typeof guestAccessActions;
  http: typeof http;
  integrationHelpers: typeof integrationHelpers;
  intelligence: typeof intelligence;
  intelligenceTools: typeof intelligenceTools;
  knowledge: typeof knowledge;
  "lib/auditConfig": typeof lib_auditConfig;
  "lib/campusHiring": typeof lib_campusHiring;
  "lib/capaTemplates": typeof lib_capaTemplates;
  "lib/groqEscalationAnalyzer": typeof lib_groqEscalationAnalyzer;
  "lib/programAuthorPrompt": typeof lib_programAuthorPrompt;
  "lib/supabaseTicketWriter": typeof lib_supabaseTicketWriter;
  "lib/toolCache": typeof lib_toolCache;
  "lib/validateRequest": typeof lib_validateRequest;
  lms: typeof lms;
  migration: typeof migration;
  notifications: typeof notifications;
  osQueries: typeof osQueries;
  peopleDashboard: typeof peopleDashboard;
  programAuthorAI: typeof programAuthorAI;
  programDrafts: typeof programDrafts;
  programMutations: typeof programMutations;
  programs: typeof programs;
  reports: typeof reports;
  roles: typeof roles;
  stores: typeof stores;
  submissionEdits: typeof submissionEdits;
  submissionMutations: typeof submissionMutations;
  submissionReviews: typeof submissionReviews;
  submissions: typeof submissions;
  tasks: typeof tasks;
  teamsSync: typeof teamsSync;
  teamsSyncInternal: typeof teamsSyncInternal;
  virtualAudit: typeof virtualAudit;
  virtualAuditAI: typeof virtualAuditAI;
  widgetData: typeof widgetData;
}>;

/**
 * A utility for referencing Convex functions in your app's public API.
 *
 * Usage:
 * ```js
 * const myFunctionReference = api.myModule.myFunction;
 * ```
 */
export declare const api: FilterApi<
  typeof fullApi,
  FunctionReference<any, "public">
>;

/**
 * A utility for referencing Convex functions in your app's internal API.
 *
 * Usage:
 * ```js
 * const myFunctionReference = internal.myModule.myFunction;
 * ```
 */
export declare const internal: FilterApi<
  typeof fullApi,
  FunctionReference<any, "internal">
>;

export declare const components: {};
