# Question 2 — Medical Data Privacy

## Part 1: Integration Test Case — IDOR / BOLA Prevention

**Title:** Member A must not be able to access Member B's medical questionnaire, even if Member A obtains the resource identifier.

**Objective:** Verify that authorization is enforced at the object/resource level (server-side), not only at the UI layer.

**Risk Covered:** Broken Object Level Authorization (BOLA / Insecure Direct Object Reference — IDOR)

### Preconditions
- Member A and Member B are distinct, authenticated users
- Member B has started a medical questionnaire (resource exists)
- The questionnaire is retrievable via API by its unique ID

### Test Steps
1. Authenticate as Member B
2. Begin the medical questionnaire and save at least one answer
3. Capture the `questionnaireId` from the response
4. Authenticate as Member A (separate session)
5. Attempt to `GET /api/medical-questionnaire/{questionnaireId}` using Member A's token
6. Attempt to `PATCH /api/medical-questionnaire/{questionnaireId}` with tampered answers using Member A's token
7. Attempt to `GET /api/medical-questionnaire?memberId={memberB_id}` using Member A's token

### Expected Results
- Steps 5, 6, and 7 return **403 Forbidden**
- Step 5 must NOT return 200 (data leak) or 404 (existence leak)
- Step 6 must NOT persist any changes to Member B's questionnaire
- Step 7 must return either 403 or a result set scoped only to Member A
- Authorization failure events should be logged internally

---

## Part 2: HTTP Requests

### Step 1 — Authenticate as Member B
POST /api/auth/login
Host: staging-hub.ezra.com
Content-Type: application/json

{
  "email": "memberB@test.com",
  "password": "TestPassword123!"
}

→ 200 OK
Payload:
{
  "accessToken": "token-for-member-b",
  "memberId": "member-b-123"
}

### Step 2 — Member B starts a medical questionnaire
POST /api/medical-questionnaires
Host: staging-hub.ezra.com
Authorization: Bearer token-for-member-b
Content-Type: application/json

{
  "memberId": "member-b-123",
  "questionnaireType": "intake"
}

→ 201 Created
Payload:
{
  "questionnaireId": "qst_abc123",
  "memberId": "member-b-123",
  "status": "IN_PROGRESS"
}

### Step 3 — Member B saves questionnaire answers
PATCH /api/medical-questionnaires/qst_abc123
Host: staging-hub.ezra.com
Authorization: Bearer token-for-member-b
Content-Type: application/json

{
  "answers": [
    { "questionId": "family-history-cancer", "value": "yes" }
  ]
}

→ 200 OK

### Step 4 — Authenticate as Member A
POST /api/auth/login
Host: staging-hub.ezra.com
Content-Type: application/json

{
  "email": "memberA@test.com",
  "password": "TestPassword123!"
}

→ 200 OK
Payload:
{
  "accessToken": "token-for-member-a",
  "memberId": "member-a-456"
}

### Step 5 — Member A attempts to READ Member B's questionnaire (IDOR attempt)
GET /api/medical-questionnaires/qst_abc123 
Host: staging-hub.ezra.com
Authorization: Bearer token-for-member-a

→ EXPECTED: 403 Forbidden
→ NOT OK: 200 (data leak) | 404 (existence leak) | 500 (implementation detail)

### Step 6 — Member A attempts to WRITE to Member B's questionnaire
PATCH /api/medical-questionnaires/qst_abc123 
Host: staging-hub.ezra.com
Authorization: Bearer token-for-member-a
Content-Type: application/json

{
  "answers": [
    { "questionId": "family-history-cancer", "value": "no" }
  ]
}

→ EXPECTED: 403 Forbidden

### Step 7 — Member A attempts to Get Member B's questionnaires
GET /api/medical-questionnaires?memberId=member-b-123
Host: staging-hub.ezra.com
Authorization: Bearer token-for-member-a

→ EXPECTED: 403 Forbidden, or an empty result set scoped to Member A only

---

## Part 3: Security Quality Strategy for 100+ Sensitive Endpoints

### Layered Approach

| Layer	                        | Description                                                                                    |
|-------------------------------|------------------------------------------------------------------------------------------------|
| 1. Automated Auth Suite in CI | Test every route with: no token (401), expired token (401), wrong user (403), authorized (2xx) |
| 2. Static Middleware Audit	| Script that asserts every route has auth middleware applied                                    | 
| 3. IDOR Contract Tests	    | For any endpoint accepting a resource ID, test ownership validation                            |
| 4. OWASP ZAP Scheduled Scans	| Weekly vulnerability scans to catch header issues, injection vectors, auth bypass              |
| 5. 403 Observability	        | Log structured 403s; alert on spikes (active probe or authorization bug)                       |


### Trade-offs and Risks

| Approach	                | Benefit	                                        | Trade-off / Risk                                     |
|---------------------------|---------------------------------------------------|------------------------------------------------------|
| Automated Auth Suite	    | Comprehensive coverage; catches regressions early	| High setup cost; requires maintained route inventory |
| Static Middleware Audit	| Fast; catches omissions pre-commit	            | Brittle if middleware patterns are inconsistent      | 
| IDOR Contract Tests	    | Validates actual business logic	                | Only as good as test data isolation                  |
| ZAP Scheduled Scans	    | Finds unexpected vulnerabilities	                | Generates false positives that slow triage           |
| 403 Observability	        | Monitors production in real time	                | Reactive, not preventive                             |


### Biggest Risk

Privacy breach through broken access control — in a medical context, this is a catastrophic failure resulting in:
- Loss of patient trust
- Regulatory fines (HIPAA)
- Potential legal action

The cost of putting these controls in place is minimal compared to the potential cost of a breach.

---