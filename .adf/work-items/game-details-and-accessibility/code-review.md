# Code review: game-details-and-accessibility

Reviewer: code reviewer agent (`adf-code-reviewer`). Result: **pass with notes**. No blocking findings.

| ID | Finding | Severity | Status |
| --- | --- | --- | --- |
| CR-X01 | A card with `accessibilityLabel` hides its inner texts from a screen reader (description). | Note | Accepted: the label has title, PEGI and hours; the description is on the detail screen (R-013). |
| CR-X02 | The detail screen shows a general message for every load error (also when the app is not connected). | Note | Accepted. |
| CR-X03 | `error` and `primary` are both red. | Note | Accepted (R-014). |
| CR-X04 | Contrast of every colour pair. | Check | Passed: lowest 5.01 (dark), 5.41 (light). |
| CR-X05 | Rules from the lecturer: no API call in a component (the hook calls the service), everything typed, no `null`, no `as` without a comment, base components extended and not replaced, no secrets, no starter file removed. | Check | Passed. |
| CR-X06 | Story ids in doc comments of new methods. | Check | Passed. |

## Review of the rework (scrolling details, images, swipe)

Result: **pass with notes**. No blocking findings.

| ID | Finding | Severity | Status |
| --- | --- | --- | --- |
| CR-X07 | The app asks for `image_url` when it loads the games. If the column does not exist in Supabase, no game loads. | Note | Accepted (R-015). `supabase/games_image_url.sql` must be run first; written in the README. |
| CR-X08 | While a like is being saved after a swipe the card is out of view until the answer comes (at most 10 seconds, then the message and the card come back). | Note | Accepted. The Like button shows the saving state. |
| CR-X09 | A swipe cannot be reached with a screen reader. | Note | Accepted: the buttons do the same and stay (DEC-007). |
| CR-X10 | Image is hidden from the screen reader (the title is read). | Check | Passed. |
| CR-X11 | No API call in a component, everything typed, no `null`, no `as`. | Check | Passed. |
