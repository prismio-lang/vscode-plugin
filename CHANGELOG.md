# Changelog

What changes in the Prismio extension for VS Code. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [0.2.0] - 2026-12-08

For the compiler's 0.3.0. The extension still works with a 0.2.0 toolchain; the answers below need 0.3.0.

Other language features that arrive with the compiler's 0.3.0 need no change in the extension: the grammar is generated from the
compiler's token tables, which gained no words, and everything else is the server's. The grammar test now colours a struct
written as a field's type, a destructuring pattern, a tuple, `?` and a `match` arm without braces. What the server answers
for them (the outline of a nested struct, the type of a tuple, the name a pattern binds) needs a toolchain that ships 0.3.0.

### Added

- With a 0.3.0 toolchain, completion in `build.ums` lists the profiles `defaultProfile` and `inherits` can name.
- Typing `@` lists the tags that can be written there, each with what it does: `@derive` above a struct, `@unroll` in
  front of a loop, nothing after a loop label (`outer@`).
- `build.ums` scopes tell apart outer sections (`project`, `targets`), nested blocks and bare values
  (`optimization = performance`, which was plain), so a theme colours each.
- The grammar colours a tag (`@derive(Eq)`, `@test`: the `@` and its name) and a `name:` label (a named argument, a struct
  literal's field, a parameter). Both were plain text before.
- With a 0.3.0 toolchain the server colours a named argument's label as the parameter it names, shows that parameter on hover,
  and finds it with go to definition, references and rename; a read of a name known to hold a value (`if x != none { x }`)
  hovers as the value's type, not as the optional.
- Snippets `derive` (a struct with derived traits), `ifsome` (`if (maybe != none) { }`), `matcho` (a `match` on an optional)
  and `named` (a call with a named argument). Each expansion is compiled by the tests.
- With a 0.3.0 toolchain built from the same change: hover on a parameter with a default shows it (`height: Int = 2`), go to
  definition on a nested struct written as a type (`Window.size`) reaches it, and go to definition on `import std.io` offers
  the package's files (it answered nothing).

### Changed

- After a `.` the list holds what is written for the value's type: its fields, methods and properties. `n.` on an `Int`
  no longer lists every library function that takes a count or a descriptor first, a `String` is not offered the file
  system, and a `T?` offers only what is written for optionals. `std.term`'s colour methods are not on a bare `s.`
  until the file imports it (a letter after the dot finds them, with the import), the core traits' methods (`eq`,
  `cmp`, `hash`, `show`) come last, `t.` on a tuple offers `0`, `1`, and `1.` offers nothing.
- With a 0.3.0 toolchain a profile is named without quotes (`defaultProfile = release`, `inherits = release`) and a quoted
  name is an error; formatting writes two or more `authors` one per line and keeps a single one as written.
- VS Code's word suggestions are off in Prismio files: where the server had nothing to offer, every word of the file
  was listed.
- Toggle Line Comment in `build.ums` writes `//`, as `prismio init` and the JetBrains plugin do (`#` is still read).

### Fixed

- Snippets were offered wherever their prefix matched: after a `.` (`s.de` listed `derive`), after `@` and on an
  `import` line. The extension serves them itself now and leaves those places to the language server.
- Enter after a manifest line that opens a bracket and holds a string (`executable("app") {`) did not indent.
- The grammar coloured `t.0.1` (a tuple indexed twice) as `t.` and the float `0.1`.

## [0.1.0] - 2026-11-11

First release. The extension is a client of the toolchain's own language server, `prismio lsp`: everything that has
to understand the language is answered by the compiler you point it at, so the editor and the build cannot disagree.
It needs VS Code 1.100 or newer and a Prismio toolchain that ships `prismio-lsp` (0.2.0). Its identifier is
`Prismio.prismio`, and it ships as `prismio-vscode-0.1.0.vsix`: one bundled file, no `node_modules`.

### Language features, from the server

- **Diagnostics as you type**, with the unsaved buffers of every open file, each file checked as part of the program
  it belongs to; and the compiler's own `UMS####` diagnostics for `build.ums`.
- **Completion**: members after a `.`, names in scope, type names, modules on an `import` line, library functions
  that are not imported yet (accepting one adds the `import`), and blocks and keys in `build.ums`.
- **Hover** with the signature and documentation comment, also for the standard library; **signature help** that
  follows the argument you are on; **inlay hints** for the type of a `let` and the parameter names at a call.
- **Navigation**: go to definition (into the standard library's source too), go to type definition, find
  references, document highlights, the outline and workspace symbols.
- **Rename**, and the **add-import quick fix** for a name whose module is already in the program.
- **Semantic highlighting** and **folding**.
- **Formatting** with `prismio fmt`, for the document or a range, the same rules as the command line.

### In the extension

- A TextMate grammar generated from the compiler's token tables (`prismio dump-tokens`), so `.psm` files are
  highlighted before the server answers and without a toolchain. Nested block comments and `///` / `/** */`
  documentation comments are their own scopes.
- **`build.ums` highlighting**: comments, blocks, keys, calls, strings with `${NAME}` and `$$`, `const` and `enum`.
- **Snippets** for `main`, `fn`, `struct`, `enum`, `codeset`, `impl`, `if`/`else`, `while`, `for`, a range `for`,
  `match`, `let`, `let mut`, `println` and `extern`; a test compiles every one with `prismio check`.
- **Run and Debug from `build.ums`**: tasks for build, test, each executable target and every `command` the manifest
  declares; **Run** and **Debug** code lenses above `fn main` and above each runnable target and command; **Prismio:
  Build and Debug a Target** starts CodeLLDB (or `cppdbg` with LLDB) on the debug build. Library and test targets are
  not offered as runnable. Every folder of a multi-root workspace gets its own.
- **Problem matchers** `$prismio` and `$prismio-ums` turn the errors `prismio build` prints into links.
- **Prismio: New Project** writes what `prismio init` writes in a folder you pick and opens it.
- A **status bar item** with the toolchain's version and the server's state; clicking it shows the Prismio output.
  A toolchain without `prismio-lsp` is named as the problem.
- **Prismio: Restart Language Server**; changing `prismio.path` restarts it, and `prismio.trace.server` applies to
  the running server.
- Editor defaults for Prismio files: 4-space indentation and `prismio fmt` as the formatter. Enter continues a `///`
  line and the ` * ` lines of a `/** */` comment.
- The Prismio logo on `.psm` files and the manifest's mark on `build.ums`, sized like the built-in language icons.

### Tested

37 end-to-end checks in real VS Code against the 0.2.0 toolchain, run from the source tree and from the packaged
`.vsix`, plus 34 unit, grammar, snippet, packaging and problem-matcher tests.

### Known issues

- The add-import quick fix is offered only when the module is already in the program; for a library function no file
  imports yet, accept it from completion instead, which adds the import. The diagnostic in that case can name an
  internal symbol (`println$pack$Int`). Both are the language server's.
- Type names are not completed inside a parameter list that is not closed yet, or in a struct written on one line.
