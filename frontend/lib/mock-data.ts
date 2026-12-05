import type { IconName } from "@/components/ui/Icon";
import type { AccentTone, BadgeStyle } from "@/components/ui/Primitives";

export interface Repository {
  id: string;
  name: string;
  owner: string;
  description: string;
  status: "CONNECTED" | "REAUTHORIZE";
  language: "JAVASCRIPT" | "PYTHON" | "MARKDOWN";
  visibility: "PRIVATE" | "PUBLIC";
  openPrs: number;
  analyses: number;
  bugs: number;
  updatedAgo: string;
  defaultBranch: string;
  lastSync: string;
  totalPrs: number;
  testsExecuted: number;
  testGaps: number;
}

export interface PullRequest {
  id: string;
  number: string;
  repoId: string;
  repoName: string;
  title: string;
  author: string;
  branch: string;
  status: "OPEN" | "CLOSED" | "MERGED";
  analysisStatus: "ANALYZED" | "NOT ANALYZED" | "RUNNING" | "COMPLETED" | "FAILED" | "PENDING";
  filesCount: number;
  functionsModified: number;
  linesAdded: number;
  linesRemoved: number;
  updatedAgo: string;
  createdDate: string;
  updatedDate: string;
  testGapsCount: number;
  bugsCount: number;
  latestAnalysisId: string;
  description: string;
}

export interface TestGap {
  id: string;
  description: string;
  file: string;
  fn: string;
  confidence: "HIGH" | "MEDIUM" | "LOW";
  status: "PENDING REVIEW" | "TEST GENERATED" | "ACCEPTED" | "REJECTED";
  prNumber: string;
  explanation: string;
  suggestedScenarios: string[];
}

export interface GeneratedTest {
  id: string;
  title: string;
  gapId: string;
  fn: string;
  file: string;
  status: "ACCEPTED" | "PENDING REVIEW" | "REJECTED";
  description: string;
  inputs: string;
  expectedOutput: string;
  explanation: string;
  code: string;
}

export interface TestExecutionItem {
  id: string;
  name: string;
  file: string;
  status: "PASSED" | "FAILED" | "ERROR" | "TIMEOUT";
  duration: string;
  expected: string;
  actual: string;
  stackTrace: string[];
  logs: string[];
}

export interface BugReport {
  id: string;
  title: string;
  repoId: string;
  repoName: string;
  prNumber: string;
  file: string;
  fn: string;
  gapId: string;
  status: "REPRODUCED" | "IN PROGRESS" | "NOT REPRODUCED" | "ENVIRONMENT DEPENDENT";
  date: string;
  detectedDate: string;
  relatedTest: string;
  expected: string;
  actual: string;
  description: string;
  consistency: number;
  attemptsSummary: string;
  steps: string[];
  stackTrace: string[];
  logs: string[];
  aiExplanation: string;
}

export interface HandoverRecord {
  id: string;
  title: string;
  repoId: string;
  repoName: string;
  prNumber: string;
  analysisId: string;
  createdDate: string;
  createdAgo: string;
  createdBy: string;
  bugsCount: number;
  gapsCount: number;
  prSummary: string;
  testGapInfo: string;
  bugInfo: string;
  reproductionSteps: string[];
  technicalExplanation: string;
}

export interface AnalysisSession {
  id: string;
  repoId: string;
  repoName: string;
  prNumber: string;
  prTitle: string;
  date: string;
  gaps: number;
  tests: number;
  bugs: number;
  status: "COMPLETED" | "RUNNING" | "FAILED";
}

export interface NotificationItem {
  id: string;
  icon: IconName;
  title: string;
  description: string;
  time: string;
  unread: boolean;
  href: string;
}

export type UserRole = "ADMINISTRATOR" | "MANAGER" | "DEVELOPER" | "VIEWER";

export interface AdminUser {
  id: string;
  name: string;
  username: string;
  email: string;
  role: UserRole;
  status: "ACTIVE" | "PENDING" | "DEACTIVATED";
  registered: string;
  registeredFull: string;
}

export interface TeamMember {
  userId: string;
  role: UserRole;
}

export interface Team {
  id: string;
  name: string;
  description: string;
  tone: AccentTone;
  leadId: string;
  members: TeamMember[];
  repoIds: string[];
  createdAt: string;
}

export interface SystemLogItem {
  id: string;
  activity: string;
  user: string;
  relatedEntity: string;
  dateTime: string;
  status: "SUCCESS" | "ERROR";
}

export const REPOSITORIES: Repository[] = [
  {
    id: "frontend-app",
    name: "frontend-app",
    owner: "@alexmorgan",
    description: "React dashboard for the customer portal.",
    status: "CONNECTED",
    language: "JAVASCRIPT",
    visibility: "PRIVATE",
    openPrs: 4,
    analyses: 12,
    bugs: 5,
    updatedAgo: "Updated 2 days ago",
    defaultBranch: "main",
    lastSync: "2 hours ago",
    totalPrs: 28,
    testsExecuted: 96,
    testGaps: 31,
  },
  {
    id: "backend-api",
    name: "backend-api",
    owner: "@alexmorgan",
    description: "REST API for accounts, billing and sessions.",
    status: "CONNECTED",
    language: "PYTHON",
    visibility: "PRIVATE",
    openPrs: 3,
    analyses: 9,
    bugs: 7,
    updatedAgo: "Updated Yesterday",
    defaultBranch: "main",
    lastSync: "1 hour ago",
    totalPrs: 21,
    testsExecuted: 148,
    testGaps: 19,
  },
  {
    id: "payments-service",
    name: "payments-service",
    owner: "@acme-labs",
    description: "Payment processing and retry logic.",
    status: "REAUTHORIZE",
    language: "PYTHON",
    visibility: "PRIVATE",
    openPrs: 2,
    analyses: 6,
    bugs: 4,
    updatedAgo: "Updated 5 days ago",
    defaultBranch: "main",
    lastSync: "5 days ago",
    totalPrs: 15,
    testsExecuted: 64,
    testGaps: 14,
  },
  {
    id: "mobile-client",
    name: "mobile-client",
    owner: "@acme-labs",
    description: "Cross-platform mobile client.",
    status: "CONNECTED",
    language: "JAVASCRIPT",
    visibility: "PUBLIC",
    openPrs: 1,
    analyses: 3,
    bugs: 2,
    updatedAgo: "Updated 1 week ago",
    defaultBranch: "main",
    lastSync: "1 week ago",
    totalPrs: 11,
    testsExecuted: 42,
    testGaps: 9,
  },
  {
    id: "auth-service",
    name: "auth-service",
    owner: "@alexmorgan",
    description: "Token issuing and session management.",
    status: "CONNECTED",
    language: "PYTHON",
    visibility: "PRIVATE",
    openPrs: 5,
    analyses: 14,
    bugs: 9,
    updatedAgo: "Updated 3 hours ago",
    defaultBranch: "main",
    lastSync: "3 hours ago",
    totalPrs: 34,
    testsExecuted: 112,
    testGaps: 24,
  },
  {
    id: "docs-site",
    name: "docs-site",
    owner: "@acme-labs",
    description: "Public documentation site.",
    status: "CONNECTED",
    language: "JAVASCRIPT",
    visibility: "PUBLIC",
    openPrs: 0,
    analyses: 1,
    bugs: 0,
    updatedAgo: "Updated 2 weeks ago",
    defaultBranch: "main",
    lastSync: "2 weeks ago",
    totalPrs: 6,
    testsExecuted: 12,
    testGaps: 2,
  },
];

export const PULL_REQUESTS: PullRequest[] = [
  {
    id: "24",
    number: "#24",
    repoId: "frontend-app",
    repoName: "frontend-app",
    title: "Update authentication",
    author: "alexm",
    branch: "feat/auth → main",
    status: "OPEN",
    analysisStatus: "ANALYZED",
    filesCount: 8,
    functionsModified: 14,
    linesAdded: 148,
    linesRemoved: 32,
    updatedAgo: "2 days ago",
    createdDate: "10 Nov 2026",
    updatedDate: "12 Nov 2026",
    testGapsCount: 5,
    bugsCount: 2,
    latestAnalysisId: "A-102",
    description:
      "Adds expiry validation to verifyToken, clears stored sessions on logout and handles refresh failures in the login flow.",
  },
  {
    id: "22",
    number: "#22",
    repoId: "frontend-app",
    repoName: "frontend-app",
    title: "Fix dashboard filters",
    author: "priya",
    branch: "fix/filters → main",
    status: "OPEN",
    analysisStatus: "NOT ANALYZED",
    filesCount: 5,
    functionsModified: 7,
    linesAdded: 64,
    linesRemoved: 18,
    updatedAgo: "3 days ago",
    createdDate: "9 Nov 2026",
    updatedDate: "10 Nov 2026",
    testGapsCount: 3,
    bugsCount: 1,
    latestAnalysisId: "A-097",
    description:
      "Preserves search query and status filters in URL parameters across page reloads.",
  },
  {
    id: "21",
    number: "#21",
    repoId: "frontend-app",
    repoName: "frontend-app",
    title: "Add rate limiter",
    author: "sam",
    branch: "feat/limiter → main",
    status: "OPEN",
    analysisStatus: "RUNNING",
    filesCount: 11,
    functionsModified: 9,
    linesAdded: 210,
    linesRemoved: 14,
    updatedAgo: "4 days ago",
    createdDate: "8 Nov 2026",
    updatedDate: "10 Nov 2026",
    testGapsCount: 7,
    bugsCount: 1,
    latestAnalysisId: "A-101",
    description:
      "Implements sliding-window API throttling and retry headers on client requests.",
  },
  {
    id: "20",
    number: "#20",
    repoId: "frontend-app",
    repoName: "frontend-app",
    title: "Upgrade UI kit",
    author: "sam",
    branch: "chore/ui-kit → main",
    status: "MERGED",
    analysisStatus: "ANALYZED",
    filesCount: 23,
    functionsModified: 18,
    linesAdded: 342,
    linesRemoved: 298,
    updatedAgo: "1 week ago",
    createdDate: "5 Nov 2026",
    updatedDate: "8 Nov 2026",
    testGapsCount: 3,
    bugsCount: 0,
    latestAnalysisId: "A-099",
    description:
      "Updates core UI primitives and token bindings across workspace panels.",
  },
  {
    id: "18",
    number: "#18",
    repoId: "frontend-app",
    repoName: "frontend-app",
    title: "Fix typo in footer",
    author: "priya",
    branch: "fix/typo → main",
    status: "CLOSED",
    analysisStatus: "NOT ANALYZED",
    filesCount: 1,
    functionsModified: 1,
    linesAdded: 2,
    linesRemoved: 2,
    updatedAgo: "2 weeks ago",
    createdDate: "1 Nov 2026",
    updatedDate: "2 Nov 2026",
    testGapsCount: 0,
    bugsCount: 1,
    latestAnalysisId: "A-094",
    description: "Corrects support link label in footer navigation.",
  },
];

export const TEST_GAPS: TestGap[] = [
  {
    id: "TG-01",
    description: "Expired token path is not tested",
    file: "auth/session.js",
    fn: "verifyToken",
    confidence: "HIGH",
    status: "PENDING REVIEW",
    prNumber: "#24",
    explanation:
      "The new expiry check throws an AuthError, but no existing test passes an expired token, so the new branch is never executed.",
    suggestedScenarios: [
      "Expired token throws AuthError",
      "Token expiring exactly now is rejected",
      "Valid token returns the payload",
    ],
  },
  {
    id: "TG-02",
    description: "Refresh failure is not handled in tests",
    file: "auth/token.js",
    fn: "refreshToken",
    confidence: "MEDIUM",
    status: "TEST GENERATED",
    prNumber: "#24",
    explanation:
      "When the refresh endpoint returns 401, refreshToken should revoke local state instead of retrying indefinitely.",
    suggestedScenarios: [
      "401 response clears refresh token",
      "Malformed refresh payload raises TokenError",
    ],
  },
  {
    id: "TG-03",
    description: "Logout does not clear stored session",
    file: "auth/session.js",
    fn: "clearSession",
    confidence: "HIGH",
    status: "ACCEPTED",
    prNumber: "#24",
    explanation:
      "clearSession removes the access token cookie but sessionStorage retains stale user metadata unless explicitly cleared.",
    suggestedScenarios: [
      "clearSession removes session key from storage",
      "Subsequent verifySession returns null",
    ],
  },
  {
    id: "TG-04",
    description: "Empty credentials edge case",
    file: "components/LoginForm.jsx",
    fn: "handleSubmit",
    confidence: "LOW",
    status: "REJECTED",
    prNumber: "#24",
    explanation:
      "Submitting whitespace-only credentials bypasses HTML required validation when triggered programmatically.",
    suggestedScenarios: [
      "Whitespace email displays validation error",
      "Submit button stays disabled until valid",
    ],
  },
  {
    id: "TG-05",
    description: "Network timeout during login",
    file: "api/client.js",
    fn: "postLogin",
    confidence: "MEDIUM",
    status: "PENDING REVIEW",
    prNumber: "#24",
    explanation:
      "AbortController timeout branch in postLogin has zero coverage and may leave loading spinners stuck.",
    suggestedScenarios: [
      "Timeout rejects with RequestTimeoutError",
      "Loading state resets after abort",
    ],
  },
];

export const GENERATED_TESTS: GeneratedTest[] = [
  {
    id: "GT-01",
    title: "Rejects expired token",
    gapId: "TG-01",
    fn: "verifyToken()",
    file: "auth/session.js",
    status: "PENDING REVIEW",
    description:
      "Verifies that verifyToken throws an AuthError when the token has expired.",
    inputs: "token = makeToken({ expired: true })",
    expectedOutput: 'throws AuthError("expired")',
    explanation:
      "The new expiry branch is not exercised by any existing test. This case passes an expired token and checks that verification fails with a clear error.",
    code: `test('rejects expired token', () => {
  const token = makeToken({ expired: true });
  expect(() => verifyToken(token)).toThrow('expired');
});`,
  },
  {
    id: "GT-02",
    title: "Handles refresh failure",
    gapId: "TG-02",
    fn: "refreshToken()",
    file: "auth/session.js",
    status: "PENDING REVIEW",
    description:
      "Ensures refreshToken clears stale credentials when the auth server rejects the refresh token.",
    inputs: "refreshToken = 'revoked_rt_91'",
    expectedOutput: 'throws AuthError("refresh_failed")',
    explanation:
      "Covers the error recovery branch introduced in PR #24 when refresh returns HTTP 401.",
    code: `test('handles refresh failure', async () => {
  mockAuthServer.rejectNext();
  await expect(refreshToken('revoked_rt_91')).rejects.toThrow('refresh_failed');
});`,
  },
  {
    id: "GT-03",
    title: "Clears session on logout",
    gapId: "TG-03",
    fn: "clearSession()",
    file: "auth/session.js",
    status: "ACCEPTED",
    description:
      "Confirms storage and memory session caches are wiped upon logout.",
    inputs: "storage.set('session', { userId: 42 })",
    expectedOutput: "storage.get('session') === null",
    explanation:
      "Prevents leftover session state from persisting across account switches.",
    code: `test('clears session on logout', () => {
  storage.set('session', { userId: 42 });
  clearSession();
  expect(storage.get('session')).toBeNull();
});`,
  },
  {
    id: "GT-04",
    title: "Blocks empty credentials",
    gapId: "TG-04",
    fn: "handleSubmit()",
    file: "auth/session.js",
    status: "REJECTED",
    description:
      "Validates that empty or whitespace email/password fields are rejected before API dispatch.",
    inputs: "email = '   ', password = ''",
    expectedOutput: "api.postLogin not called",
    explanation:
      "Avoids unnecessary network roundtrips when form inputs are blank.",
    code: `test('blocks empty credentials', () => {
  const submit = renderLoginForm({ email: '   ', password: '' });
  expect(api.postLogin).not.toHaveBeenCalled();
});`,
  },
];

export const TEST_EXECUTIONS: TestExecutionItem[] = [
  {
    id: "EX-01",
    name: "rejects expired token",
    file: "session.js",
    status: "FAILED",
    duration: "0.21s",
    expected: 'throws AuthError("expired")',
    actual: 'returned { sub: "42" }',
    stackTrace: [
      "at verifyToken (session.js:2)",
      "at Object.<anonymous> (session.test.js:6)",
    ],
    logs: [
      "> running session.test.js",
      'expected AuthError("expired")',
      'received { sub: "42" }',
    ],
  },
  {
    id: "EX-02",
    name: "posts login with timeout",
    file: "client.js",
    status: "PASSED",
    duration: "0.40s",
    expected: "rejects RequestTimeoutError",
    actual: "rejected RequestTimeoutError",
    stackTrace: [],
    logs: ["> running client.test.js", "✓ posts login with timeout (400ms)"],
  },
  {
    id: "EX-03",
    name: "clears session on logout",
    file: "session.js",
    status: "PASSED",
    duration: "0.08s",
    expected: "storage.get('session') === null",
    actual: "null",
    stackTrace: [],
    logs: ["> running session.test.js", "✓ clears session on logout (80ms)"],
  },
  {
    id: "EX-04",
    name: "blocks empty credentials",
    file: "LoginForm.jsx",
    status: "PASSED",
    duration: "0.12s",
    expected: "validation error rendered",
    actual: "validation error rendered",
    stackTrace: [],
    logs: ["> running LoginForm.test.jsx", "✓ blocks empty credentials (120ms)"],
  },
  {
    id: "EX-05",
    name: "handles refresh failure",
    file: "token.js",
    status: "ERROR",
    duration: "0.34s",
    expected: 'throws AuthError("refresh_failed")',
    actual: "TypeError: Cannot read properties of undefined (reading 'status')",
    stackTrace: [
      "at refreshToken (token.js:18)",
      "at Object.<anonymous> (token.test.js:14)",
    ],
    logs: [
      "> running token.test.js",
      "Unhandled TypeError in refreshToken (token.js:18)",
    ],
  },
];

export const BUG_REPORTS: BugReport[] = [
  {
    id: "BUG-014",
    title: "Expired token accepted on login",
    repoId: "frontend-app",
    repoName: "frontend-app",
    prNumber: "#24",
    file: "auth/session.js",
    fn: "verifyToken",
    gapId: "TG-01",
    status: "REPRODUCED",
    date: "12 Nov",
    detectedDate: "12 Nov 2026",
    relatedTest: "rejects expired token",
    expected: 'throws AuthError("expired")',
    actual: 'returned { sub: "42" }',
    description:
      "verifyToken accepts a token whose exp claim is already in the past and returns its payload instead of throwing.",
    consistency: 100,
    attemptsSummary: "3 total · 3 successful · 0 failed",
    steps: [
      "Create a token with exp set 60 seconds in the past",
      "Call verifyToken(token)",
      "Observe that the payload is returned instead of an error",
    ],
    stackTrace: [
      "at verifyToken (session.js:2)",
      "at Object.<anonymous> (session.test.js:6)",
    ],
    logs: [
      "[14:15:02] running reproduction 1/3",
      "[14:15:02] verifyToken returned payload",
      "[14:15:02] expected AuthError(expired)",
    ],
    aiExplanation:
      "AI explanation: the expiry claim is never compared with the current time, so expired tokens pass verification.",
  },
  {
    id: "BUG-013",
    title: "Retry loop skips idempotency key",
    repoId: "backend-api",
    repoName: "backend-api",
    prNumber: "#19",
    file: "payments/retry.py",
    fn: "dispatch_retry",
    gapId: "TG-08",
    status: "IN PROGRESS",
    date: "11 Nov",
    detectedDate: "11 Nov 2026",
    relatedTest: "test_retry_preserves_idempotency_key",
    expected: "header Idempotency-Key present on retry",
    actual: "header omitted after attempt 2",
    description:
      "Subsequent retry attempts rebuild the request headers dictionary without copying the original idempotency key.",
    consistency: 67,
    attemptsSummary: "3 total · 2 successful · 1 failed",
    steps: [
      "Trigger a transient 503 on first payment POST",
      "Inspect headers on the automatic retry request",
      "Observe Idempotency-Key is missing",
    ],
    stackTrace: ["at dispatch_retry (payments/retry.py:44)"],
    logs: [
      "[11:20:04] running reproduction 1/3",
      "[11:20:05] retry #2 missing Idempotency-Key header",
    ],
    aiExplanation:
      "AI explanation: retry_headers() creates a fresh dict instead of cloning request.headers.",
  },
  {
    id: "BUG-012",
    title: "Session not cleared on logout",
    repoId: "frontend-app",
    repoName: "frontend-app",
    prNumber: "#24",
    file: "auth/session.js",
    fn: "clearSession",
    gapId: "TG-03",
    status: "NOT REPRODUCED",
    date: "11 Nov",
    detectedDate: "11 Nov 2026",
    relatedTest: "clears session on logout",
    expected: "sessionStorage empty after logout",
    actual: "session cleared in isolated run",
    description:
      "Logout flow reported lingering cached profile state when two tabs were open simultaneously.",
    consistency: 0,
    attemptsSummary: "3 total · 0 successful · 3 failed",
    steps: [
      "Initialize active session in storage",
      "Invoke clearSession()",
      "Check storage key after teardown",
    ],
    stackTrace: [],
    logs: ["[10:04:11] storage key cleared across 3/3 runs"],
    aiExplanation:
      "AI explanation: issue only occurs with cross-tab BroadcastChannel sync, not reproduced in single-context runner.",
  },
  {
    id: "BUG-011",
    title: "Filter state lost after refresh",
    repoId: "frontend-app",
    repoName: "frontend-app",
    prNumber: "#22",
    file: "dashboard/filters.js",
    fn: "syncFiltersToUrl",
    gapId: "TG-06",
    status: "REPRODUCED",
    date: "10 Nov",
    detectedDate: "10 Nov 2026",
    relatedTest: "preserves status filter on reload",
    expected: "?status=OPEN retained in query string",
    actual: "query string reset to empty",
    description:
      "Initial mount effect overwrites URL search params with default state before hydrating from location.search.",
    consistency: 100,
    attemptsSummary: "3 total · 3 successful · 0 failed",
    steps: [
      "Navigate to /repositories?status=CONNECTED",
      "Reload page",
      "Observe filter resets to ALL",
    ],
    stackTrace: ["at syncFiltersToUrl (dashboard/filters.js:19)"],
    logs: ["[09:12:33] reproduced in 3/3 browser replays"],
    aiExplanation:
      "AI explanation: state initializer defaults before reading URLSearchParams.",
  },
  {
    id: "BUG-009",
    title: "Rate limiter skips burst window",
    repoId: "backend-api",
    repoName: "backend-api",
    prNumber: "#21",
    file: "api/limiter.py",
    fn: "allow_request",
    gapId: "TG-07",
    status: "ENVIRONMENT DEPENDENT",
    date: "9 Nov",
    detectedDate: "9 Nov 2026",
    relatedTest: "enforces burst quota",
    expected: "429 returned on 11th request within 1s",
    actual: "depends on Redis clock precision",
    description:
      "Sub-second burst counters drift when Redis TTL granularity rounds down to whole seconds.",
    consistency: 33,
    attemptsSummary: "3 total · 1 successful · 2 failed",
    steps: [
      "Send 12 concurrent requests inside 250ms",
      "Check rate limiter rejection count",
    ],
    stackTrace: ["at allow_request (api/limiter.py:31)"],
    logs: ["[16:40:10] burst limit exceeded under high clock skew"],
    aiExplanation:
      "AI explanation: EXPIRE uses second resolution instead of PEXPIRE millisecond precision.",
  },
];

export const HANDOVER_RECORDS: HandoverRecord[] = [
  {
    id: "HR-007",
    title: "Auth refactor handover",
    repoId: "frontend-app",
    repoName: "frontend-app",
    prNumber: "#24",
    analysisId: "A-102",
    createdDate: "12 Nov 2026",
    createdAgo: "2 days ago",
    createdBy: "alexm",
    bugsCount: 2,
    gapsCount: 5,
    prSummary:
      "Adds expiry validation to verifyToken and clears stored sessions on logout. Modified files: session.js, token.js, LoginForm.jsx, client.js.",
    testGapInfo:
      "5 gaps identified. Missing scenarios include expired tokens, refresh failure and empty credentials. 12 test cases were generated.",
    bugInfo:
      "BUG-014: expired token accepted by verifyToken. Related failing test: rejects expired token. Status: reproduced.",
    reproductionSteps: [
      "Create a token with exp 60 seconds in the past",
      "Call verifyToken(token)",
      "Verify that an AuthError is thrown",
    ],
    technicalExplanation:
      "The exp claim is never compared with the current time before the payload is returned. Check jwt options and clock tolerance when changing this area.",
  },
  {
    id: "HR-006",
    title: "Payment retry findings",
    repoId: "backend-api",
    repoName: "backend-api",
    prNumber: "#19",
    analysisId: "A-100",
    createdDate: "11 Nov 2026",
    createdAgo: "2 days ago",
    createdBy: "priya",
    bugsCount: 1,
    gapsCount: 3,
    prSummary:
      "Updates payment gateway retry strategy and backoff multipliers across checkout workers.",
    testGapInfo:
      "3 gaps identified around idempotency headers, 504 gateway timeouts and duplicate webhook delivery.",
    bugInfo:
      "BUG-013: retry loop skips idempotency key on second attempt. Status: in progress.",
    reproductionSteps: [
      "Simulate HTTP 503 from payment provider",
      "Inspect outbound headers on attempt #2",
      "Verify Idempotency-Key matches attempt #1",
    ],
    technicalExplanation:
      "Ensure request builders copy immutable header maps across retries so downstream charges remain idempotent.",
  },
  {
    id: "HR-005",
    title: "Rate limiter review",
    repoId: "backend-api",
    repoName: "backend-api",
    prNumber: "#21",
    analysisId: "A-101",
    createdDate: "10 Nov 2026",
    createdAgo: "4 days ago",
    createdBy: "sam",
    bugsCount: 1,
    gapsCount: 7,
    prSummary:
      "Adds sliding window limiter middleware for authenticated API routes.",
    testGapInfo:
      "7 gaps surfaced across burst windows, Redis disconnects and IPv6 header parsing.",
    bugInfo: "BUG-009: burst window skips limit under sub-second clock skew.",
    reproductionSteps: [
      "Send 12 concurrent requests in <250ms",
      "Verify HTTP 429 is returned after quota=10",
    ],
    technicalExplanation:
      "Switch TTL calls to millisecond precision (PEXPIRE) for burst buckets.",
  },
  {
    id: "HR-004",
    title: "UI kit upgrade notes",
    repoId: "frontend-app",
    repoName: "frontend-app",
    prNumber: "#20",
    analysisId: "A-099",
    createdDate: "8 Nov 2026",
    createdAgo: "6 days ago",
    createdBy: "sam",
    bugsCount: 0,
    gapsCount: 3,
    prSummary:
      "Migrated glass panels, badges and interactive drawers to updated design tokens.",
    testGapInfo:
      "3 minor accessibility focus-trap gaps identified in modal dialogs.",
    bugInfo: "No regressions reproduced; all 6 generated tests passed.",
    reproductionSteps: [
      "Open Disconnect Repository modal via keyboard",
      "Verify focus returns to trigger on Escape",
    ],
    technicalExplanation:
      "Modal wrapper restores activeElement ref on unmount.",
  },
];

export const ANALYSIS_SESSIONS: AnalysisSession[] = [
  {
    id: "A-102",
    repoId: "frontend-app",
    repoName: "frontend-app",
    prNumber: "#24",
    prTitle: "#24 Update authentication",
    date: "12 Nov",
    gaps: 5,
    tests: 12,
    bugs: 2,
    status: "COMPLETED",
  },
  {
    id: "A-101",
    repoId: "backend-api",
    repoName: "backend-api",
    prNumber: "#21",
    prTitle: "#21 Add rate limiter",
    date: "10 Nov",
    gaps: 7,
    tests: 15,
    bugs: 1,
    status: "COMPLETED",
  },
  {
    id: "A-100",
    repoId: "backend-api",
    repoName: "backend-api",
    prNumber: "#19",
    prTitle: "#19 Fix payment retry",
    date: "9 Nov",
    gaps: 3,
    tests: 8,
    bugs: 1,
    status: "RUNNING",
  },
  {
    id: "A-099",
    repoId: "frontend-app",
    repoName: "frontend-app",
    prNumber: "#20",
    prTitle: "#20 Upgrade UI kit",
    date: "8 Nov",
    gaps: 3,
    tests: 6,
    bugs: 0,
    status: "COMPLETED",
  },
  {
    id: "A-097",
    repoId: "mobile-client",
    repoName: "mobile-client",
    prNumber: "#17",
    prTitle: "#17 Refactor store",
    date: "7 Nov",
    gaps: 0,
    tests: 0,
    bugs: 0,
    status: "FAILED",
  },
];

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: "N-1",
    icon: "check",
    title: "Analysis completed",
    description:
      "PR #24 in frontend-app finished with 5 test gaps and 12 generated tests.",
    time: "2 min ago",
    unread: true,
    href: "/repositories/frontend-app/pull-requests/24/analysis",
  },
  {
    id: "N-2",
    icon: "play",
    title: "Test execution completed",
    description: "9 passed, 2 failed, 1 error in backend-api PR #19.",
    time: "1 hour ago",
    unread: true,
    href: "/repositories/frontend-app/pull-requests/24/analysis/execution",
  },
  {
    id: "N-3",
    icon: "bug",
    title: "Bug reproduction result",
    description: "BUG-014 reproduced in 3 of 3 attempts.",
    time: "3 hours ago",
    unread: true,
    href: "/bug-reports/BUG-014",
  },
  {
    id: "N-4",
    icon: "github",
    title: "GitHub connection error",
    description: "Access to payments-service needs to be reauthorized.",
    time: "Yesterday",
    unread: false,
    href: "/repositories/payments-service/settings",
  },
  {
    id: "N-5",
    icon: "book",
    title: "Handover record created",
    description: "Auth refactor handover is ready to export.",
    time: "2 days ago",
    unread: false,
    href: "/handover/HR-007",
  },
];

export const ADMIN_USERS: AdminUser[] = [
  {
    id: "alex-morgan",
    name: "Alex Morgan",
    username: "@alexmorgan",
    email: "alex@example.com",
    role: "MANAGER",
    status: "ACTIVE",
    registered: "12 Nov",
    registeredFull: "12 Nov 2026",
  },
  {
    id: "priya-shah",
    name: "Priya Shah",
    username: "@priyashah",
    email: "priya@example.com",
    role: "DEVELOPER",
    status: "ACTIVE",
    registered: "14 Nov",
    registeredFull: "14 Nov 2026",
  },
  {
    id: "sam-rivera",
    name: "Sam Rivera",
    username: "@samrivera",
    email: "sam@example.com",
    role: "DEVELOPER",
    status: "PENDING",
    registered: "13 Nov",
    registeredFull: "13 Nov 2026",
  },
  {
    id: "maya-patel",
    name: "Maya Patel",
    username: "@mayapatel",
    email: "maya@example.com",
    role: "MANAGER",
    status: "ACTIVE",
    registered: "09 Nov",
    registeredFull: "09 Nov 2026",
  },
  {
    id: "jordan-lee",
    name: "Jordan Lee",
    username: "@jordanlee",
    email: "jordan@example.com",
    role: "VIEWER",
    status: "ACTIVE",
    registered: "12 Nov",
    registeredFull: "12 Nov 2026",
  },
  {
    id: "casey-admin",
    name: "Casey Admin",
    username: "@caseyadmin",
    email: "casey@example.com",
    role: "ADMINISTRATOR",
    status: "ACTIVE",
    registered: "1 Oct",
    registeredFull: "1 Oct 2026",
  },
  {
    id: "riley-chen",
    name: "Riley Chen",
    username: "@rileychen",
    email: "riley@example.com",
    role: "VIEWER",
    status: "DEACTIVATED",
    registered: "28 Sep",
    registeredFull: "28 Sep 2026",
  },
];

export const TEAMS: Team[] = [
  {
    id: "platform-core",
    name: "Platform Core",
    description:
      "Owns web dashboard, API services, and automated PR test execution pipelines.",
    tone: "cyan",
    leadId: "alex-morgan",
    members: [
      { userId: "alex-morgan", role: "MANAGER" },
      { userId: "priya-shah", role: "DEVELOPER" },
      { userId: "sam-rivera", role: "DEVELOPER" },
      { userId: "jordan-lee", role: "VIEWER" },
    ],
    repoIds: ["frontend-app", "backend-api"],
    createdAt: "10 Oct 2026",
  },
  {
    id: "auth-security",
    name: "Auth & Security",
    description:
      "Token lifecycle, OAuth verification, session hardening, and bug reproduction.",
    tone: "violet",
    leadId: "maya-patel",
    members: [
      { userId: "alex-morgan", role: "DEVELOPER" },
      { userId: "maya-patel", role: "MANAGER" },
      { userId: "priya-shah", role: "MANAGER" },
    ],
    repoIds: ["auth-service", "backend-api"],
    createdAt: "18 Oct 2026",
  },
  {
    id: "payments-reliability",
    name: "Payments & Reliability",
    description:
      "Checkout retry resilience, webhook verification, and cross-service QA.",
    tone: "pink",
    leadId: "maya-patel",
    members: [
      { userId: "maya-patel", role: "MANAGER" },
      { userId: "sam-rivera", role: "DEVELOPER" },
      { userId: "jordan-lee", role: "VIEWER" },
    ],
    repoIds: ["payments-service", "mobile-client"],
    createdAt: "02 Nov 2026",
  },
];

export interface RolePermissionRow {
  name: string;
  admin: boolean;
  manager: boolean;
  developer: boolean;
  viewer: boolean;
}

export const ROLE_PERMISSIONS: RolePermissionRow[] = [
  { name: "View Dashboard", admin: true, manager: true, developer: true, viewer: true },
  { name: "Manage Repositories", admin: true, manager: true, developer: true, viewer: false },
  { name: "Analyze Pull Requests", admin: true, manager: true, developer: true, viewer: false },
  { name: "Review Generated Tests", admin: true, manager: true, developer: true, viewer: false },
  { name: "Execute Tests", admin: true, manager: true, developer: true, viewer: false },
  { name: "View Bug Reports", admin: true, manager: true, developer: true, viewer: true },
  { name: "View Handover Records", admin: true, manager: true, developer: true, viewer: true },
  { name: "Create & Manage Teams", admin: true, manager: true, developer: false, viewer: false },
  { name: "Add & Manage Team Members", admin: true, manager: true, developer: false, viewer: false },
  { name: "Manage User Roles", admin: true, manager: true, developer: false, viewer: false },
  { name: "System Logs & Platform Admin", admin: true, manager: false, developer: false, viewer: false },
];

export const SYSTEM_LOGS: SystemLogItem[] = [
  {
    id: "L-5021",
    activity: "Pull request analysis started",
    user: "alexm",
    relatedEntity: "frontend-app #24",
    dateTime: "14 Nov 14:02",
    status: "SUCCESS",
  },
  {
    id: "L-5020",
    activity: "Test execution",
    user: "priya",
    relatedEntity: "backend-api #19",
    dateTime: "14 Nov 13:48",
    status: "SUCCESS",
  },
  {
    id: "L-5019",
    activity: "Repository connection",
    user: "sam",
    relatedEntity: "payments-service",
    dateTime: "14 Nov 12:20",
    status: "ERROR",
  },
  {
    id: "L-5018",
    activity: "User login",
    user: "jordan",
    relatedEntity: "—",
    dateTime: "14 Nov 11:05",
    status: "SUCCESS",
  },
  {
    id: "L-5017",
    activity: "Bug reproduction",
    user: "system",
    relatedEntity: "BUG-014",
    dateTime: "14 Nov 10:41",
    status: "SUCCESS",
  },
];

export function statusBadgeStyle(status: string): BadgeStyle {
  const s = status.toUpperCase();
  if (
    [
      "COMPLETED",
      "REPRODUCED",
      "CONNECTED",
      "ANALYZED",
      "ACCEPTED",
      "PASSED",
      "HIGH",
      "ACTIVE",
      "ADMINISTRATOR",
      "MANAGER",
      "SUCCESS",
      "DONE",
    ].includes(s)
  ) {
    return "solid";
  }
  if (
    [
      "IN PROGRESS",
      "RUNNING",
      "OPEN",
      "TEST GENERATED",
      "MEDIUM",
      "DEVELOPER",
      "JAVASCRIPT",
      "PYTHON",
      "EMAIL VERIFIED",
      "ERROR",
    ].includes(s)
  ) {
    return "blue";
  }
  if (
    [
      "FAILED",
      "NOT REPRODUCED",
      "REJECTED",
      "LOW",
      "MERGED",
      "REAUTHORIZE",
      "DEACTIVATED",
    ].includes(s)
  ) {
    return "outline";
  }
  return "muted";
}
