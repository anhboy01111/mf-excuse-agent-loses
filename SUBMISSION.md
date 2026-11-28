# Retry the signed submission

HTTP 422 `entry_signature` rejected the submission before scoring. It is not an error in `main.py`, which already writes a valid one-line entry. A repository patch cannot repair the signature on the rejected request: the retry must sign the final payload and submit it with the authenticated make.fun account.

1. Commit and push the revision you intend to enter. In the official unpacked make.fun kit, sign in as the entering account and confirm that the kit is set up for the exact repository, commit, and transcripts you intend to submit.
2. Keep the payout-wallet keypair local, outside Git and out of transcripts. From this repository, run:

   ```sh
   node scripts/submit-signed.mjs "/absolute/path/to/unpacked-kit" "/absolute/path/to/payout-wallet-keypair.json"
   ```

   The script runs `node cli/makefun.mjs submit --keypair <file>` from inside the kit. The official CLI links the wallet if needed, signs a fresh entry message, and submits it. Use this command for the retry instead of replaying the rejected request. Do not run it as part of the scoring program.
3. Confirm that the CLI reports acceptance. The request must arrive within 10 minutes of signing and before `2026-11-29T19:00:00.000Z`. If the repository, commit, or transcripts change, or the signature expires, run the command again to sign the new request.

If submitting by hand, fetch `GET /api/competitions/u-irvan-motion-the-excuse-an-agent-gives-after-it-66364b3d/requirements` and fill in every field of `how_to_submit.entry_message_template` with the exact values for the request. Use LF line breaks and no trailing newline. Sign the exact UTF-8 bytes with the Ed25519 key of a wallet linked to the entering account. Send the unchanged message as `entry_message` and the raw signature encoded in base58 as `entry_signature`.
