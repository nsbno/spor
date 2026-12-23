---
"@vygruppen/spor-icon-react": patch
"@vygruppen/spor-react": patch
---

Faster page loads: each brand's theme is created when it is first used instead of all four on import, and icons your app doesn't use are no longer bundled.

`IconComponent` is now a `FunctionComponent` instead of a `ForwardRefExoticComponent`. Icons still accept a `ref`.