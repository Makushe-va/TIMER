import { useEffect, useRef, useState } from "react";
const LS_KEY = "func-timer";

export default function FuncTimer() {
    const init = () => {
        const s = JSON.parse(localStorage.getItem(LS_KEY) || "{}");
        return { seconds: Number.isInteger(s.seconds) ? s.seconds : 0, running: s.running ?? true };
    };
    const [{ seconds, running }, setState] = useState(init);
    const idRef = useRef(null);

    useEffect(() => {
        if (running) idRef.current = setInterval(() => setState((s) => ({ ...s, seconds: s.seconds + 1 })), 1000);
        return () => { if (idRef.current) clearInterval(idRef.current); idRef.current = null; };
    }, [running]);

    useEffect(() => {
        console.log(`Updated: ${seconds}`);
        localStorage.setItem(LS_KEY, JSON.stringify({ seconds, running }));
    }, [seconds, running]);

    const start = () => setState((s) => (s.running ? s : { ...s, running: true }));
    const stop  = () => setState((s) => ({ ...s, running: false }));
    const reset = () => setState((s) => ({ ...s, seconds: 0 }));

    return (
        <div>
            <h3>Function Timer</h3>
            <div className="timer">
                <div className={`value ${running ? "" : "stopped"}`}>{seconds}s</div>
                <div className="buttons">
                    <button onClick={start}>Start</button>
                    <button onClick={stop}>Stop</button>
                    <button onClick={reset}>Reset</button>
                </div>
            </div>
        </div>
    );
}
