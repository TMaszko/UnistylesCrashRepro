## Reproduction steps:
1. Run the app on iOS simulator with metro
2. Once bundle is loaded and you can see the white screen press `R` to reload the app
3. Wait for a bit and you should be able to see the crash

Reasoning

## Chart
![Chart](UnistylesIssue.png)

## Chart walk-through:

1. Main thread starts the react native app:
    1. Calls `[RCTHost start]` that calls `[RCTInstance _start]` and in the end this `RCTInstance` starts **new** JS thread (every time `_start` is called!)
2. JS thread is busy doing its job (some heavy computational task i.e)
3. In the meantime the reload is requested (could be from expo, or CMD+R (Refresh command) doesn’t matter).
    1. The command is received on the `Main thread` and listeners (i.e RCTHost) are being notified and `didReceiveReloadCommand` method is called
    2. This trigger invalidate that calls  `dispatchOnJSThread` with [`turboModulesManager invalidate]` baked into the callback
    3. JS thread is still busy … but at the same time new start procedure is starting and new `JS thread` is going to be created (second one)
    4. JS thread finally executes its callback (b) that calls `[turboModulesManager invalidate]`
    5. This call will be processed asynchronously on the `Turbo modules queue` because `Unistyles` doesn’t declare explicitly its queue
    6. This shows us 2 JS threads at the same time
    ![Duplicated JS threads](duplicate_jsthreads.png)
    This is the place where the newly created thread is `stuck`
    ![JS thread stuck](evaluate_proof.png)
4. Turbo modules are being invalidated during the `evaluateJavaScript`
5. JS bundle tries to call just invalidated module and we get a crash

