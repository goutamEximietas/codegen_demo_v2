# Test Cases for Input Validation

## Overview
This document contains test cases to validate input handling for invalid inputs such as multiple decimals, consecutive operators, and invalid characters.

### Test Case 1: Multiple Decimals
- Description: Verify input does not accept multiple decimal points in a single number.
- Steps:
  1. Enter number with one decimal point (e.g., 3.14).
  2. Attempt to enter another decimal point in the same number.
- Expected Result: Second decimal point is ignored or prevented.

### Test Case 2: Consecutive Operators
- Description: Verify input does not accept consecutive operators (e.g., ++, --, **).
- Steps:
  1. Enter a number.
  2. Enter an operator.
  3. Attempt to enter another operator immediately.
- Expected Result: Second operator is ignored or replaced.

### Test Case 3: Invalid Characters
- Description: Verify input does not accept invalid characters (e.g., letters, special symbols).
- Steps:
  1. Attempt to enter invalid characters.
- Expected Result: Invalid characters are ignored or rejected.

### Test Case 4: Leading Operators
- Description: Verify input handling when starting with an operator.
- Steps:
  1. Attempt to start input with an operator.
- Expected Result: Input is either prevented or handled correctly.

### Test Case 5: Empty Input
- Description: Verify behavior when no input is entered and '=' is pressed.
- Steps:
  1. Press '=' without entering any input.
- Expected Result: No calculation performed, possibly an error message.
