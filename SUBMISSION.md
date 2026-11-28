# Retry the signed submission

HTTP 422 was an `entry_signature` rejection, not an output-scoring error. Make.fun could not verify the signature for the submitted payload against a wallet on the submitting account. Leave `main.py` unchanged: it already writes a valid one-line entry.

1. Finalize and push the commit you intend to enter. In the unpacked make.fun kit, sign in as the submitting account and make sure the kit uses the exact repository, commit, and transcripts you intend to submit.
2. From the root of that kit, run `node cli/makefun.mjs submit --keypair "/absolute/path/to/payout-wallet-keypair.json"`. Keep the keypair local and outside Git. The CLI links the wallet to your account if needed, signs a fresh entry message, and submits it immediately.
3. Confirm the CLI reports acceptance. The submission must arrive within 10 minutes of signing and before `2026-11-29T19:00:00.000Z`. If anything in the payload changes or the signature expires, run the command again rather than replaying the rejected request.

The helper in this repository runs the same signed submission. While still in the kit directory, invoke `node "/absolute/path/to/repository/scripts/submit-signed.mjs" "/absolute/path/to/payout-wallet-keypair.json"`.
