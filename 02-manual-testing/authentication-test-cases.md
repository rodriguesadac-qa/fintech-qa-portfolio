# Authentication Test Cases

## 1. Overview

This document contains the manual test cases designed to validate the authentication and password recovery workflows of a fictional fintech application.

Each test case defines the preconditions, test data, execution steps and expected results required to verify the application's behavior.

These test cases are based on the scenarios documented in `01-test-strategy/authentication-test-scenarios.md`.

**Execution status:** Not Executed

## 2. Test Environment

| Field | Description |
|---|---|
| Application | Fictional fintech application |
| Test Type | Manual Testing |
| Browser | To be defined |
| Operating System | To be defined |
| Test Account | Authorized demo account |
| Test Data | Fictional test data only |

## 3. Test Case Structure

- **Test Case ID:** Unique identifier.
- **Scenario ID:** Related test scenario.
- **Preconditions:** Conditions required before execution.
- **Test Data:** Input data used during testing.
- **Execution Steps:** Actions performed by the tester.
- **Expected Result:** Expected application behavior.
- **Actual Result:** Observed behavior during execution.
- **Status:** Pass, Fail or Blocked.

---

## 4. Login Test Cases

### TC-AUTH-001 — Login with valid credentials

**Scenario ID:** AUTH-001

**Priority:** Critical

**Testing Type:** Functional

**Preconditions:**
- A valid and active demo account exists.
- The login page is accessible.

**Test Data:**
- Email: `valid.user@example.com`
- Password: `[Valid test password]`

**Execution Steps:**
1. Open the login page.
2. Enter the registered email address.
3. Enter the correct password.
4. Click the Login button.

**Expected Result:**
- Authentication is successful.
- The user is redirected to the authenticated area.
- No authentication error is displayed.

**Actual Result:** Not executed.

**Status:** Not Executed.

---

### TC-AUTH-002 — Login with an incorrect password

**Scenario ID:** AUTH-002

**Priority:** High

**Testing Type:** Negative / Security

**Preconditions:**
- An active demo account exists.
- The login page is accessible.

**Test Data:**
- Email: `valid.user@example.com`
- Password: `[Incorrect password]`

**Execution Steps:**
1. Open the login page.
2. Enter the registered email address.
3. Enter an incorrect password.
4. Click the Login button.

**Expected Result:**
- Authentication is rejected.
- An appropriate and contextual error message is displayed.
- No authenticated session is created.
- The response does not unnecessarily disclose sensitive account information.

**Actual Result:** Not executed.

**Status:** Not Executed.

---

### TC-AUTH-003 — Account lockout after exceeding the allowed login attempts

**Scenario ID:** AUTH-008

**Priority:** Critical

**Testing Type:** Security

**Preconditions:**
- A demo account exists.
- The maximum number of failed attempts is configured.
- The account is not already locked.

**Test Data:**
- Email: `valid.user@example.com`
- Password: `[Incorrect password]`

**Execution Steps:**
1. Open the login page.
2. Enter the registered email address.
3. Enter an incorrect password.
4. Submit the login form.
5. Repeat the process until the configured attempt limit is reached.
6. Attempt to log in again.

**Expected Result:**
- Failed attempts are counted according to the security policy.
- The account is locked when the configured threshold is reached.
- Further authentication attempts are rejected.
- The user receives appropriate recovery instructions.

**Actual Result:** Not executed.

**Status:** Not Executed.

---

## 5. Password Recovery Test Cases

### TC-REC-001 — Request password recovery using an associated email

**Scenario ID:** REC-001

**Priority:** High

**Testing Type:** Functional

**Preconditions:**
- An active account exists.
- The account has an associated email address.
- The recovery functionality is available.

**Test Data:**
- Email: `valid.user@example.com`

**Execution Steps:**
1. Open the login page.
2. Select the password recovery option.
3. Enter the associated email address.
4. Submit the recovery request.
5. Check the designated test inbox.

**Expected Result:**
- The recovery request is processed.
- A recovery email is sent to the associated address.
- The user receives clear instructions to continue the recovery process.

**Actual Result:** Not executed.

**Status:** Not Executed.

---

### TC-REC-002 — Request password recovery using an unassociated email

**Scenario ID:** REC-004

**Priority:** High

**Testing Type:** Negative / Security

**Preconditions:**
- The recovery page is accessible.
- The test email is not associated with any account.

**Test Data:**
- Email: `unknown.user@example.com`

**Execution Steps:**
1. Open the password recovery page.
2. Enter the unassociated email address.
3. Submit the request.
4. Observe the response displayed by the application.

**Expected Result:**
- The application displays a generic response.
- The response does not reveal whether the email is associated with an account.
- No recovery link is sent for an unassociated account.

**Actual Result:** Not executed.

**Status:** Not Executed.

---

### TC-REC-003 — Open a valid password recovery link

**Scenario ID:** REC-005

**Priority:** High

**Testing Type:** Functional

**Preconditions:**
- A valid recovery request has been submitted.
- A recovery email has been received.
- The recovery token has not expired or been used.

**Test Data:**
- Recovery link: `[Valid test recovery link]`

**Execution Steps:**
1. Open the recovery email.
2. Select the password recovery link.
3. Verify that the password reset page is displayed.

**Expected Result:**
- The recovery link is accepted.
- The password reset page is accessible.
- The user can proceed with the password change.

**Actual Result:** Not executed.

**Status:** Not Executed.

---

### TC-REC-004 — Open an expired password recovery link

**Scenario ID:** REC-006

**Priority:** High

**Testing Type:** Negative / Security

**Preconditions:**
- A recovery link has been generated.
- The token validity period has expired.

**Test Data:**
- Recovery link: `[Expired test recovery link]`

**Execution Steps:**
1. Open the expired recovery link.
2. Observe the application's response.

**Expected Result:**
- The application rejects the expired token.
- The password reset process cannot continue.
- The user receives an explanation and guidance to request a new recovery link.

**Actual Result:** Not executed.

**Status:** Not Executed.

---

### TC-REC-005 — Set a password that meets all requirements

**Scenario ID:** REC-009

**Priority:** High

**Testing Type:** Functional

**Preconditions:**
- A valid and unused recovery token exists.
- The password reset page is accessible.
- Password requirements are documented.

**Test Data:**
- New password: `[Password meeting all documented requirements]`
- Confirmation: `[Matching password]`

**Execution Steps:**
1. Open the valid recovery link.
2. Enter a new password that meets all requirements.
3. Confirm the new password.
4. Submit the form.
5. Observe the confirmation message.

**Expected Result:**
- The new password is accepted.
- The password is updated successfully.
- The user receives confirmation of the successful change.
- The previous password can no longer authenticate the account.

**Actual Result:** Not executed.

**Status:** Not Executed.

---

### TC-REC-006 — Set a password that does not meet the requirements

**Scenario ID:** REC-010

**Priority:** High

**Testing Type:** Negative

**Preconditions:**
- A valid recovery token exists.
- Password requirements are documented.

**Test Data:**
- New password: `[Password violating one documented requirement]`

**Execution Steps:**
1. Open the valid recovery link.
2. Enter a password that violates one of the documented requirements.
3. Submit the form.
4. Observe the validation response.

**Expected Result:**
- The password is rejected.
- The application identifies the unmet requirement.
- The password is not updated.
- The user can correct the input and try again.

**Actual Result:** Not executed.

**Status:** Not Executed.

---

### TC-REC-007 — Reuse a recovery link after successful password reset

**Scenario ID:** REC-007

**Priority:** Critical

**Testing Type:** Security

**Preconditions:**
- A valid recovery token exists.
- A password reset has already been completed successfully using that token.

**Test Data:**
- Recovery link: `[Previously used recovery link]`

**Execution Steps:**
1. Complete a password reset using the recovery link.
2. Reopen the same recovery link.
3. Attempt to access the password reset page.
4. Observe the application's response.

**Expected Result:**
- The previously used token is rejected.
- The password reset process cannot be repeated using the same token.
- The application provides guidance to request a new recovery link if necessary.

**Actual Result:** Not executed.

**Status:** Not Executed.

---

## 6. Execution Summary

| Metric | Result |
|---|---|
| Total Test Cases | 10 |
| Executed | 0 |
| Passed | 0 |
| Failed | 0 |
| Blocked | 0 |
| Not Executed | 10 |

## 7. Execution Notes

- All test cases must be executed using authorized demo accounts.
- Actual results must be recorded after execution.
- Evidence should be attached where applicable.
- Any deviation from the expected result should be documented as a potential defect.
- Security-related tests must remain within the authorized test environment.
- Test execution must not be reported as completed until evidence and results have been recorded.

## 8. Requirements and Assumptions

The following requirements must be confirmed before execution:

- Maximum failed login attempts and lockout policy.
- Recovery token validity period.
- Password complexity requirements.
- Password history and reuse policy.
- Email notification behavior.
- Recovery and identity verification procedures.
- Session invalidation behavior after password changes.

