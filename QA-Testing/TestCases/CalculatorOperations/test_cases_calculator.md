# Test Cases for Calculator Operations

## Overview
This document contains detailed test cases for all calculator operations including addition, subtraction, multiplication, division, and edge cases.

### Test Case 1: Addition
- Description: Verify addition of two positive numbers.
- Steps:
  1. Enter first number (e.g., 5).
  2. Press '+' button.
  3. Enter second number (e.g., 3).
  4. Press '=' button.
- Expected Result: Display shows 8.

### Test Case 2: Subtraction
- Description: Verify subtraction of two numbers.
- Steps:
  1. Enter first number (e.g., 10).
  2. Press '-' button.
  3. Enter second number (e.g., 4).
  4. Press '=' button.
- Expected Result: Display shows 6.

### Test Case 3: Multiplication
- Description: Verify multiplication of two numbers.
- Steps:
  1. Enter first number (e.g., 7).
  2. Press '*' button.
  3. Enter second number (e.g., 6).
  4. Press '=' button.
- Expected Result: Display shows 42.

### Test Case 4: Division
- Description: Verify division of two numbers.
- Steps:
  1. Enter first number (e.g., 20).
  2. Press '/' button.
  3. Enter second number (e.g., 5).
  4. Press '=' button.
- Expected Result: Display shows 4.

### Test Case 5: Edge Case - Division by Zero
- Description: Verify behavior when dividing by zero.
- Steps:
  1. Enter first number (e.g., 10).
  2. Press '/' button.
  3. Enter second number (0).
  4. Press '=' button.
- Expected Result: Display shows error message or handles gracefully.

### Test Case 6: Edge Case - Large Numbers
- Description: Verify calculation with very large numbers.
- Steps:
  1. Enter a large number (e.g., 999999999).
  2. Perform an operation (e.g., '+', '-', '*', '/').
  3. Enter another large number.
  4. Press '=' button.
- Expected Result: Correct calculation without overflow or crash.

### Test Case 7: Edge Case - Decimal Numbers
- Description: Verify calculation with decimal numbers.
- Steps:
  1. Enter decimal number (e.g., 5.5).
  2. Perform an operation.
  3. Enter another decimal number.
  4. Press '=' button.
- Expected Result: Correct decimal calculation.
