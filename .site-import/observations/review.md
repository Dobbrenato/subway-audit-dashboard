# Website import review

Source: https://subwayauditoria.vercel.app/
Imported path: /

## Page inventory
The supplied page has a payment-confirmation heading, explanatory sentence, portrait VTurb video and a playback-gated external checkout link. No additional same-site page links, navigation menus, nested popups, tabs, accordions or carousels were found.

## Visual comparison
Compared at 1280 × 1800 and 390 × 844. Confirmation text, green checkmark, red edge glow, blue portrait-video border, fonts and spacing match the source landmarks. Wheel checks reached the document bottom and returned to the heading; this short page has no independently scrolling panels or sticky header changes. Reduced-motion checks show no repeated checkout pulse and no horizontal clipping.

## Video repair
The initial capture flattened the player into an image. The repaired page loads the source VTurb player, using the same player ID and hosted media. Source and preview screenshots show actual changing video frames. The player uses a closed internal tree: the first probe for an open shadow root was blocked, so verification was changed to the provider's currentTime, play and pause APIs.

## Checkout repair
The original link starts hidden and is revealed after 45 seconds of accumulated continuous playback. Pauses and seek jumps do not count. This rule was restored and covered with small tests. Query parameters are carried to the source checkout destination. No payment, form submission or account changes are performed during verification.

## Scope limits
The page reproduces the source's payment-confirmation text; it does not verify an actual payment. The external checkout remains on Kubopay. Source Facebook and UTMify tracking scripts were not copied by the importer and are not verified. VTurb remains an external hosted player rather than a static image fallback.

## Confirmed interaction results
Desktop and phone video-center clicks pause and resume the source and preview video. Continuous playback, API pause/resume and 45-second checkout reveal passed on the source at both sizes and on the preview desktop. The preview phone checkout reveal and user click also passed in a separate check; navigation was intercepted before any external payment request. All three retained tests pass.
