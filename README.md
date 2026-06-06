# shadcn/ui `buttonVariants` outline repro

Minimal reproduction for a `buttonVariants({ variant: "outline" })` class merging inconsistency in the Base UI Luma button.

## Issue

The `Button` component renders the `outline` variant correctly because it wraps `buttonVariants(...)` with `cn(...)`.

However, when `buttonVariants({ variant: "outline" })` is used directly on a `Link` or plain `a` tag, the generated class string includes both:

```txt
border-transparent
border-border
```

In some environments, `border-transparent` wins, causing the raw link/anchor version to render without the visible outline.

Wrapping the result in `cn(...)` fixes it.

## Run locally

```bash
bun install
bun dev
```

Open http://localhost:3000

## Reproduction cases

The page renders:

1. `<Button variant="outline" />`
2. `<Link className={buttonVariants({ variant: "outline" })}>`
3. `<Link className={cn(buttonVariants({ variant: "outline" }))}>`
4. `<a className={buttonVariants({ variant: "outline" })}>`
5. `<a className={cn(buttonVariants({ variant: "outline" }))}>`

## Expected behavior

All outline variants should render visually the same.

## Actual behavior

The raw `buttonVariants(...)` link/anchor can render without the visible outline.

The `Button` component and the `cn(buttonVariants(...))` versions render correctly.

## Notes

This appears to happen because direct `buttonVariants(...)` usage emits unresolved conflicting border utilities, while `cn(...)` / `tailwind-merge` removes the conflict.
