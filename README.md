<p align="center">
  <img src="assets/icon.svg" width="88" height="88" alt="Scorium">
</p>

# Scorium

**Readable on the surface. Programmable when you need it.**

Scorium is a configuration language for files people write by hand. It starts as plain typed data. When a file needs a variable, a condition, a loop or a function, the language is already there. No migration to YAML anchors, templates or a second scripting layer.

**[Open the live showcase →](https://scorium-lang.github.io/scorium-showcase/)**

## What it is

A Scorium file is ordinary key/value data until the file needs logic.

```scor
server {
    host = localhost
    port = 8080
    timeout = 5s
    enabled = true
}
```

When it grows, the same syntax carries the logic:

```scor
@base = 8000

for i = 1, 3 do
    worker {
        name = worker-$i
        port = base + i
    }
end
```

No second file, no template language, no switch to raw Lua for a loop.

## What it can do

- **Typed values.** `5s` is a duration, `#8EDDFF` is a color, integers stay integers. The host receives values, not strings it has to parse.
- **Schema validation.** The application defines the nodes, keys and types it accepts. Wrong shapes fail with source spans and typo suggestions instead of drifting into a string.
- **Logic in place.** Variables, expressions, conditions, loops, functions and includes are part of the same file.
- **Sandboxed by default.** Evaluation has no filesystem, network, process or package access. A host can deliberately expose capabilities; loop and instruction limits are built in.
- **Canonical formatting.** `scorium fmt` produces one stable shape from the syntax tree, idempotently.
- **Portable tooling.** Every released CLI exposes `check`, `parse`, `fmt` and `eval`, with `--json` for editors and CI.

## Who it's for

Scorium is for application and server configuration that people maintain, especially when:

- a beginner should be able to read and edit the file without learning a scripting language;
- an advanced user eventually needs a variable, a condition, a loop or a function;
- the application needs typed values, schema validation and predictable formatting;
- the same config might be read from Rust, TypeScript/JavaScript, Go or the JVM.

It is **not** a general-purpose programming language, and it is not trying to replace JSON as a wire format.

## One language, native ports

The specification is the source of truth. Each implementation targets the same language version and runs the same conformance corpus; host APIs stay idiomatic.

| Host | Implementation | Status |
| --- | --- | --- |
| Rust | [scorium-rs](https://github.com/Scorium-lang/scorium-rs) | Released |
| TypeScript / JavaScript | [scorium-js](https://github.com/Scorium-lang/scorium-js) | Released |
| Go | [scorium-go](https://github.com/Scorium-lang/scorium-go) | Released |
| JVM / JDK | [scorium-jvm](https://github.com/Scorium-lang/scorium-jvm) | Released |
| Python | scorium-python (not public yet) | In development: core done, 55/55 applicable fixtures |
| .NET / C# | not started | Planned |

The live showcase has current versions, install commands and the capability matrix.

## Status

The language contract is **0.2.1**, stable for the core language. Implementation libraries are still pre-1.0, so host APIs can change between minor releases. Python is the active next port; .NET follows.

Next for the language itself: Lua scripts become part of the core. Every port will run sandboxed `script {}` blocks that can define functions the config calls, emit entries in order, and provide callbacks the host runs later. Today only Rust executes Lua; the other ports reject `script {}` with a clear error.

## Try it

- [Live showcase](https://scorium-lang.github.io/scorium-showcase/): what each port looks like and how to install it.
- [Specification](https://github.com/Scorium-lang/scorium-spec): the normative language definition.
- [GitHub org](https://github.com/Scorium-lang): every implementation and the spec.

## This repo

This repository contains the static showcase page. There is no build step:

```sh
python3 -m http.server 4173
# open http://localhost:4173
```

## License and artwork

Scorium is source-available under [PolyForm Strict 1.0.0](LICENSE). Commercial use requires a written agreement; see [COMMERCIAL.md](https://github.com/Scorium-lang/scorium-spec/blob/main/COMMERCIAL.md).

Scorium artwork by [Fi3w0](https://github.com/Fi3w0) is licensed under [CC BY-NC-SA 4.0](assets/ARTWORK_LICENSE).
