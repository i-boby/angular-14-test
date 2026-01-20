# E2E Test Analysis Report

**Angular Upgrade:** 14.0.0 → 15.0.0

**Version:** 15.0.0

*This report contains detailed information about e2e test analysis, including applied fixes and remaining failures.*

## Summary

- **Test Analysis Iterations:** 0
- **Max Retries:** 10

## Remaining Test Failures

✅ No remaining test failures.


---

## 🔍 Debug Information

*This section contains debug information collected during the upgrade process.*

### Debug Entry 1

**Location:** `angular_upgrade_agent.py:2134`
**Message:** _complete_and_transition_version called
**Hypothesis:** A

**Data:**
```json
{
  "current_version": "15.0.0",
  "version_index": 0,
  "commands_count": 2,
  "command_index": 2,
  "build_status": "BuildStatus.SUCCESS",
  "enable_unit_test": true,
  "enable_e2e_test": true,
  "upgrade_phase": "UpgradePhase.COMMANDS",
  "commands": [
    {
      "status": "completed",
      "description": "Update Angular CLI to version 15.0.0"
    },
    {
      "status": "completed",
      "description": "Update Angular Core to version 15.0.0"
    }
  ]
}
```

---

### Debug Entry 2

**Location:** `angular_upgrade_agent.py:3977`
**Message:** Before filtering test logs for report
**Hypothesis:** B

**Data:**
```json
{
  "version": "15.0.0",
  "test_action_logs_count": 27,
  "has_version": true,
  "test_log_versions": [
    "15.0.0",
    "15.0.0",
    "15.0.0",
    "15.0.0",
    "15.0.0",
    "15.0.0",
    "15.0.0",
    "15.0.0",
    "15.0.0",
    "15.0.0"
  ]
}
```

---

### Debug Entry 3

**Location:** `angular_upgrade_agent.py:3986`
**Message:** After filtering test logs
**Hypothesis:** B

**Data:**
```json
{
  "version": "15.0.0",
  "normalized_target": "15.0.0",
  "test_logs_count": 27,
  "test_log_versions": [
    "15.0.0",
    "15.0.0",
    "15.0.0",
    "15.0.0",
    "15.0.0"
  ]
}
```

---

### Debug Entry 4

**Location:** `angular_upgrade_agent.py:4094`
**Message:** Before generating report
**Hypothesis:** D

**Data:**
```json
{
  "version": "15.0.0",
  "source_version": "14.0.0",
  "upgrade_log_total_count": 84,
  "test_logs_count": 27,
  "test_log_versions": [
    "15.0.0",
    "15.0.0",
    "15.0.0",
    "15.0.0",
    "15.0.0",
    "15.0.0",
    "15.0.0",
    "15.0.0",
    "15.0.0",
    "15.0.0"
  ],
  "has_unit_results": true,
  "has_e2e_results": true
}
```

---

### Debug Entry 5

**Location:** `upgrade_report_generator.py:135`
**Message:** Version filtering in report generator
**Hypothesis:** B

**Data:**
```json
{
  "version": "15.0.0",
  "normalized_target": "15.0.0",
  "total_logs_before": 84,
  "total_logs_after": 84,
  "test_logs_before": 27,
  "test_logs_after": 27,
  "test_log_versions_before": [
    "15.0.0",
    "15.0.0",
    "15.0.0",
    "15.0.0",
    "15.0.0"
  ]
}
```

---

### Debug Entry 6

**Location:** `upgrade_report_generator.py:135`
**Message:** Version filtering in report generator
**Hypothesis:** B

**Data:**
```json
{
  "version": "15.0.0",
  "normalized_target": "15.0.0",
  "total_logs_before": 84,
  "total_logs_after": 84,
  "test_logs_before": 27,
  "test_logs_after": 27,
  "test_log_versions_before": [
    "15.0.0",
    "15.0.0",
    "15.0.0",
    "15.0.0",
    "15.0.0"
  ]
}
```

---
