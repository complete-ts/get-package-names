# `get-package-names` Agent Instructions

- This is a GitHub Action. It is not published to npm. Consumers use it with
  `complete-ts/get-package-names@v1`, so a release is the `v1` Git tag.
- GitHub runs the compiled output at `dist/main.js`, so it must be committed.
  After changing anything in `src`, run `bun run build` and commit the result.
- Run `bun run lint` to ensure that the project passes all checks. The
  `checkCompiledOutputInRepo` step only passes when the Git working tree is
  clean, so commit your changes before relying on it.
- Once your changes pass all other checks, commit and push them automatically,
  without asking first. Then, run `bun run lint` again to ensure that the
  `checkCompiledOutputInRepo` step passes.

## Publishing

- Never use `bun run publish` (`complete-cli publish`). It bumps the `version`
  field in the `package.json` file and publishes to npm, and this project has no
  version and is private.
- Before publishing, the `main` branch must be clean, pushed, and passing CI:

  ```sh
  git status
  gh run list --branch main --limit 1
  ```

- Publish by moving the `v1` tag to the latest commit on the `main` branch:

  ```sh
  git tag --force v1 HEAD
  git push --force origin v1
  ```

  This takes effect immediately for everyone who uses the action. To roll back,
  move the tag to the previous commit in the same way.

- Then, recreate the GitHub release. (Otherwise, the repository page keeps
  showing the date of the old release, since the date of a release cannot be
  edited.) This does not delete the tag:

  ```sh
  gh release delete v1 --yes
  gh release create v1 --title v1 --notes "" --verify-tag --latest
  ```

- Finally, verify that the tag on the remote points at the latest commit:

  ```sh
  git ls-remote --tags origin
  ```
