# Authentication Test Scenarios

## 1. Overview

This document defines the test scenarios for the authentication and password recovery functionalities of a fictional fintech application.

The objective is to validate authentication workflows, password recovery, account protection and session management, ensuring functional reliability, security and a consistent user experience.

## 2. Test Scenario Structure

Each scenario includes:
- **Scenario ID:** Unique identifier.
- **Description:** Functionality or behavior being tested.
- **Preconditions:** Conditions required before execution.
- **Expected Result:** Expected system behavior.
- **Priority:** Critical, High or Medium.
- **Testing Type:** Functional, Negative, Security or Regression.

---

## 3. Login and Credential Validation

| ID | Scenario | Preconditions | Expected Result | Priority | Testing Type |
|---|---|---|---|---|---|
| AUTH-001 | Login with valid credentials | Active account exists | User successfully accesses the account | Critical | Functional |
| AUTH-002 | Login with incorrect password | Registered email and incorrect password | Authentication is rejected and an appropriate error message is displayed | High | Negative |
| AUTH-003 | Login with unregistered email | Email is not associated with an account | Authentication is rejected without revealing account existence | High | Security |
| AUTH-004 | Login with empty mandatory fields | Login page is accessible | Validation messages identify the required fields | Medium | Negative |
| AUTH-005 | Login with invalid email format | Login page is accessible | Invalid email format is rejected | Medium | Negative |
| AUTH-006 | Display remaining login attempts | Account has a defined attempt limit | Remaining attempts are displayed according to the security policy | High | Functional |
| AUTH-007 | Warning before account lockout | User reaches the configured warning threshold | User receives a warning about the upcoming lockout | High | Functional |
| AUTH-008 | Account lockout after exceeding allowed attempts | Login attempt limit is configured | Further authentication attempts are blocked according to policy | Critical | Security |
| AUTH-009 | Login attempt with locked account | Account is locked | Access is denied and recovery instructions are provided | Critical | Security |
| AUTH-010 | Login using alternative authentication methods | Alternative methods are enabled | User can authenticate through the available supported methods | High | Functional |

## 4. Password Recovery

| ID | Scenario | Preconditions | Expected Result | Priority | Testing Type |
|---|---|---|---|---|---|
| REC-001 | Request recovery using a valid associated email | Active account exists | Recovery request is accepted and a recovery email is sent | High | Functional |
| REC-002 | Request recovery using an invalid email format | Recovery page is accessible | Invalid email format is rejected | Medium | Negative |
| REC-003 | Request recovery using an old, no longer associated email | Previous email is no longer linked to the account | Recovery is not initiated for the old address | High | Negative |
| REC-004 | Request recovery using a valid but unassociated email | Email is not linked to an account | Generic response is displayed without revealing account existence | High | Security |
| REC-005 | Open a valid recovery link within its validity period | Valid recovery token exists | User can access the password reset process | High | Functional |
| REC-006 | Open an expired recovery link | Recovery token has expired | Access is denied and the user can request a new link | High | Negative |
| REC-007 | Reuse a recovery link after successful password reset | Token has already been used | Token is rejected and cannot be reused | Critical | Security |
| REC-008 | Use the same recovery link in multiple sessions | Valid recovery token exists | Only one password reset operation can be completed successfully | Critical | Security |
| REC-009 | Set a password that meets all requirements | Valid recovery token exists | New password is accepted and saved successfully | High | Functional |
| REC-010 | Set a password that does not meet requirements | Valid recovery token exists | Password is rejected and validation feedback is displayed | High | Negative |
| REC-011 | Attempt to reuse the previous password | Password history policy is enabled | Previous password is rejected if reuse is prohibited by policy | High | Security |
| REC-012 | Complete recovery using a previously used token | Token has been invalidated | Password reset cannot be completed again | Critical | Security |
| REC-013 | Interrupt password reset before confirmation | Valid recovery token exists | Previous password remains valid and no incomplete password change is applied | High | Negative |

## 5. Recovery Notifications and Identity Verification

| ID | Scenario | Preconditions | Expected Result | Priority | Testing Type |
|---|---|---|---|---|---|
| REC-014 | Send notification after a recovery request | Recovery request is submitted | Account owner receives a notification about the request | High | Functional |
| REC-015 | Reject an unrecognized recovery request | Recovery request notification is received | User can access a secure process to report or reject the request | High | Security |
| REC-016 | Invalidate recovery token after request rejection | Recovery request has been rejected | Associated recovery token becomes invalid | Critical | Security |
| REC-017 | Complete identity verification successfully | Identity verification process is available | User can proceed with recovery after successful verification | Critical | Functional |
| REC-018 | Fail identity verification | Identity verification process is available | Recovery is denied and appropriate guidance is displayed | Critical | Security |

## 6. Session Management

| ID | Scenario | Preconditions | Expected Result | Priority | Testing Type |
|---|---|---|---|---|---|
| SES-001 | Terminate existing sessions after password change | User has active sessions on multiple devices | All selected sessions are invalidated | High | Functional |
| SES-002 | Keep existing sessions after password change | Session retention is permitted by policy | Existing sessions remain active if the user chooses this option | High | Functional |
| SES-003 | Apply session policy after password recovery | Password recovery is completed | Sessions follow the security policy defined for password recovery | Critical | Security |
| SES-004 | Access an invalidated session | Session has been terminated | User is required to authenticate again | Critical | Security |
| SES-005 | Change password without selecting a session option | Session management choice is presented | System applies the documented default behavior | High | Functional |

---

## 7. Assumptions and Requirements to Confirm

The following behaviors depend on product-specific requirements and must be confirmed before execution:

- Maximum number of failed login attempts.
- Exact threshold for the account lockout warning.
- Account lockout duration and recovery procedure.
- Whether remaining login attempts are displayed to users.
- Supported alternative authentication methods.
- Recovery link validity period.
- Password complexity and history requirements.
- Identity verification requirements.
- Whether password recovery automatically terminates existing sessions.
- Whether users can choose to retain existing sessions after a password change.

## 8. Execution Notes

- Test using authorized demo accounts and non-sensitive test data.
- Record actual results and evidence for each executed scenario.
- Report unexpected behavior through individual bug reports.
- Prioritize Critical and High scenarios.
- Document blocked tests and unresolved risks.
- Do not consider the authentication workflow fully validated until critical defects and residual risks have been reviewed.

