<p align="center">
  <img src="assets/icon.svg" width="96" height="96" alt="Scorium">
</p>

# Scorium showcase

A one-page showcase of the native Scorium implementations: Rust, TypeScript/JavaScript, Go and the JVM, with Python and .NET in progress.

**Live page:** <https://scorium-lang.github.io/scorium-showcase/>

The page is static HTML, CSS and a small copy-button script. There is no build step.

## Preview

```sh
python3 -m http.server 4173
```

Open <http://localhost:4173>.

## Deploy

The root `index.html` is ready for GitHub Pages. Enable Pages from the `main` branch, root directory.

## Notes

Version and conformance data reflects the current releases at language contract `0.2.1`. Update the page when a port releases.

Scorium is source-available under [PolyForm Strict 1.0.0](LICENSE). Brand artwork is licensed under [CC BY-NC-SA 4.0](assets/ARTWORK_LICENSE).
