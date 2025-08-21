# Test Cases for Error Handling

## Overview
This document contains test cases to verify error handling scenarios including division by zero and invalid operations.

### Test Case 1: Division by Zero
- Description: Verify application handles division by zero gracefully.
- Steps:
  1. Enter a number.
  2. Press '/' button.
  3. Enter zero.
  4. Press '=' button.
- Expected Result: Display shows an error message or handles the error without crashing.

### Test Case 2: Invalid Operation Sequence
- Description: Verify handling of invalid operation sequences.
- Steps:
  1. Enter a number.
  2. Enter an operator.
  3. Enter another operator without a number in between.
  4. Press '=' button.
- Expected Result: Error message or correction of input.

### Test Case 3: Overflow Error
- Description: Verify handling of numeric overflow.
- Steps:
  1. Enter very large numbers.
  2. Perform operations that could cause overflow.
- Expected Result: Application handles overflow gracefully without crashing.

### Test Case 4: Empty Input Error
- Description: Verify behavior when '=' is pressed with empty input.
- Steps:
  1. Press '=' without any input.
- Expected Result: No operation performed, possibly an error message.
