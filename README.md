# Preferred name test lab

Practise [self-paced test engineering](https://gaojimmyms.github.io/ausunity-testeng-pack/before-the-session.html) with a fictional member profile. This is not an Australian Unity system. No accounts, API, package installation or Copilot subscription required.

## Try it in a browser

Choose **Code → Download ZIP**, extract the whole archive and open `index.html` in a modern browser. Keep `profile.js` beside it. Work offline with the synthetic presets only. Each tab starts at `Sample`; reload discards changes.

**AC1:** Save 1–40 ASCII letters and show the exact saved name when reopened. **AC2:** Reject 0 or more than 40 letters with a validation message and preserve the previous name. Use repeated `A` only. Whitespace and Unicode rules are out of scope.

1. In **Practice**, select **Reset**, choose a length, then **Save**. Record the message before selecting **Reopen**. Compare the displayed name and length with your prediction.
2. Start with 20, then try 0, 1, 39, 40 and 41. Reset before each case. Practice has two deliberate defects. Do not fix the app.
3. Select **Reference** to start fresh and repeat with the same inputs. This is a separate comparison, not a retry. Both modes use in-memory state, not a real service.

## Optional automation

Use Node.js 22 or newer. Open a terminal in the extracted folder containing `profile.js`, not in the learning pack. Run these commands separately:

```text
node --version
node --test baseline.test.js
node regression.cjs practice
node regression.cjs reference
```

If Node is unavailable, stay with the manual path. If a file is missing, check your current directory and extract the complete archive again. If the browser shows no buttons for lengths, check JavaScript is enabled and `profile.js` is present. Never bypass device restrictions.

<details>
<summary>Check your results after your attempt</summary>

The baseline passes 2/2 but misses the upper boundary. Practice passes 4/6 and exits non-zero: 40 reports success but keeps `Sample`; 41 reports rejection but stores 40 letters. Reference passes 6/6. A zero-test run or any other failure is not the expected result. The automated checks cover the shared model, not the browser interface.

For an extra challenge, copy `baseline.test.js` to `challenge.test.js`. Add one missing boundary test without looking at `regression.cjs`. Run `node --test challenge.test.js`. Confirm the new test fails on Practice and passes when only its fixture mode changes to Reference.
</details>

Record mode, revision or download date, steps, expected and actual results and remaining gaps. Keep your work local. Delete only your extracted practice copy when finished.
