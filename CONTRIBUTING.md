# Publishing a demo

Keep source footage, account details, receipts, credentials and private links out of this public repository. Review every frame and obtain publication approval before pushing even a branch or uploading a draft. Upload silent, metadata-clean MP4s only to GitHub Releases.

1. Start a branch from current main. Confirm the latest release matches catalog.json. Wait if another release is in progress.
2. Pick a UTC tag like `demo-20261214-120000`. Update catalog.json with the tag and the complete set of videos. Each chapter maps to a recording label, lowercase SHA-256 and byte count. Use the keys and labels in catalog.ts. Keep unchanged chapters and their exact files.
3. With Node 24, run `node catalog.ts > README.md`. Check the diff and open a pull request with only catalog.json and README.md. Wait for the catalog check and review the exact commit before merging.
4. Create a draft GitHub Release targeting the merge commit. Attach the complete verified set as `<chapter>.mp4`. Verify names, sizes and hashes against the catalog before publishing as Latest. Verify the public downloads again. Preserve old tags and releases.
5. If interrupted, reconcile the pull request, merged catalog and release by tag before resuming. Never overwrite a published file. Correct mistakes in a new reviewed version.

The public catalog contains released videos only. Keep unpublished archives private.
