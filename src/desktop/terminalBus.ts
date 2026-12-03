type Listener = (command: string) => void;

let listener: Listener | null = null;
const pending: string[] = [];

const flush = () => {
    if (!listener) return;
    pending.splice(0).forEach((command) => listener?.(command));
};

/** Sends a command to the terminal; kept until a terminal is open to run it. */
export const sendToTerminal = (command: string) => {
    pending.push(command);
    flush();
};

/** Called by the terminal when it mounts. Returns the unsubscribe function. */
export const subscribeTerminal = (cb: Listener) => {
    listener = cb;
    // Deliver commands sent before the terminal was open, after the current render
    queueMicrotask(flush);
    return () => {
        if (listener === cb) listener = null;
    };
};
