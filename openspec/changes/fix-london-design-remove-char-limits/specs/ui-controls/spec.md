# ui-controls Specification Delta

## MODIFIED Requirements

### Requirement: Text Input Fields
The application SHALL provide text input fields for customizing street sign content, with support for variable numbers of fields per city and unlimited text length.

#### Scenario: Unlimited text input
- GIVEN any text input field
- WHEN the user types
- THEN there MUST be no character limit enforced
- AND the input MUST accept text of any reasonable length
- AND no character counter MUST be displayed

#### Scenario: Three-field city input display
- GIVEN London city is selected
- WHEN the input form is rendered
- THEN three input fields MUST be visible: street, postcode, and district
- AND the postcode field MUST be positioned between street and district fields
- AND the postcode field MUST be labeled "Postcode"
- AND none of the fields MUST have character limits

## REMOVED Requirements

### ~~Requirement: Three-field character counting~~
~~GIVEN London city with three input fields~~
~~WHEN text is entered in any field~~
~~THEN each field MUST display its own character counter~~
~~AND character limits MUST be enforced per field configuration~~

This requirement is removed. Character counters and limits are no longer part of the UI.

### ~~Requirement: User Feedback and Validation - Character limit enforcement~~
~~GIVEN a text input field has a character limit~~
~~WHEN the user reaches the limit~~
~~THEN further input MUST be prevented~~
~~AND a visual indicator MUST show the limit has been reached~~

This requirement is removed. Character limits are no longer enforced.

## ADDED Requirements

### Requirement: Dynamic Preview Feedback
The application SHALL provide real-time visual feedback showing how long text is fitted within the sign design.

#### Scenario: Long text preview update
- GIVEN a user enters a very long street name
- WHEN the text exceeds comfortable display width
- THEN the preview MUST update in real-time
- AND the SVG MUST show the text fitted (scaled or width-adjusted)
- AND the user MUST see how the final sign will appear

#### Scenario: Performance with long text
- GIVEN a user is typing long text
- WHEN each character is entered
- THEN the preview update MUST complete within 100ms
- AND there MUST be no noticeable lag or stuttering
