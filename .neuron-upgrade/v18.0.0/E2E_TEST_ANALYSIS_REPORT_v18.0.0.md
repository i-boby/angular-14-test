# E2E Test Analysis Report

**Angular Upgrade:** 17.0.0 → 18.0.0

**Version:** 18.0.0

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

**Location:** `angular_upgrade_agent.py:3977`
**Message:** Before filtering test logs for report
**Hypothesis:** B

**Data:**
```json
{
  "version": "18.0.0",
  "test_action_logs_count": 0,
  "has_version": false,
  "test_log_versions": []
}
```

---

### Debug Entry 2

**Location:** `angular_upgrade_agent.py:4094`
**Message:** Before generating report
**Hypothesis:** D

**Data:**
```json
{
  "version": "18.0.0",
  "source_version": "17.0.0",
  "upgrade_log_total_count": 43,
  "test_logs_count": 0,
  "test_log_versions": [],
  "has_unit_results": true,
  "has_e2e_results": true
}
```

---

### Debug Entry 3

**Location:** `upgrade_report_generator.py:135`
**Message:** Version filtering in report generator
**Hypothesis:** B

**Data:**
```json
{
  "version": "18.0.0",
  "normalized_target": "18.0.0",
  "total_logs_before": 43,
  "total_logs_after": 43,
  "test_logs_before": 0,
  "test_logs_after": 0,
  "test_log_versions_before": []
}
```

---

### Debug Entry 4

**Location:** `upgrade_report_generator.py:135`
**Message:** Version filtering in report generator
**Hypothesis:** B

**Data:**
```json
{
  "version": "18.0.0",
  "normalized_target": "18.0.0",
  "total_logs_before": 43,
  "total_logs_after": 43,
  "test_logs_before": 0,
  "test_logs_after": 0,
  "test_log_versions_before": []
}
```

---
