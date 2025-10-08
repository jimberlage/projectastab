# Conventions

This lays out a list of coding conventions to follow for certain language types.

## Javascript/Typescript

This refers to all javascript or typescript (there is a separate section on JSX/TSX, but these rules should apply to them too.)

### Types

Any types (particularly those that represent API request/responses) should be placed in `src/types`.  Make exceptions only for types what are hyper-specific to the component at hand, and are very unlikely to ever be shared in other components.

Prefer interfaces for object types, particularly if they are API responses, to allow for keys the server sends that we don't yet understand.

Alphabetize keys in objects.  Use common acronyms (e.g. ID, URL) like Go does, rather than (Id, Url.)

## JSX/TSX

These directives are specific to files that use JSX syntax.  The rules for javascript/typescript also apply, except where explicitly noted here.

### Props

Props should be given their own type and should allow for overriding the `className` parameter by default.  They should be exported.  They should be referenced by a `props` variable passed to the component.

The cn helper should be imported and used to compose user-set values with default styles that make sense for the component.

Example:

```jsx
import { cn } from "@/lib/utils";

export interface FooProps {
  className?: string;
  isBar: boolean;
}

export const Foo: React.FC<FooProps> = (props) => {
  return (
    <div className={cn("flex flex-row", props.className)}>
      {props.isBar ? <p>bar</p> : <p>baz</p>}
    </div>
  )
}
```

### Default exports

If the component is a rendered page (lives in `src/app/**/page.tsx`), the default export should be whatever the page compnent is.  It is OK to define other helper components in the page, but be judicious and abstract them into their own file when appropriate.

Example:

```jsx

import { cn } from "@/lib/utils";

export interface MyPageProps {
  className?: string;
  isBar: boolean;
}

export const MyPage: React.FC<MyPageProps> = (props) => {
  return (
    <div className={cn("flex flex-row", props.className)}>
      {/* ... */}
    </div>
  )
}

export default MyPage;
```
