import React from "react";

const LS_KEY = "class-timer";

export default class ClassTimer extends React.Component {
    state = (() => {
        const s = JSON.parse(localStorage.getItem(LS_KEY) || "{}");
        return { seconds: Number.isInteger(s.seconds) ? s.seconds : 0, running: s.running ?? true };
    })();

    intervalId = null;

    componentDidMount() {
        if (this.state.running) this.start();
    }
    componentDidUpdate(_, prevState) {
        if (prevState.seconds !== this.state.seconds) console.log(`Updated: ${this.state.seconds}`);
        localStorage.setItem(LS_KEY, JSON.stringify(this.state));
    }
    componentWillUnmount() {
        this.stopTick();
    }

    tick = () => this.setState((s) => ({ seconds: s.seconds + 1 }));
    stopTick = () => { if (this.intervalId) clearInterval(this.intervalId); this.intervalId = null; };

    start = () => {
        if (this.intervalId) return;
        this.intervalId = setInterval(this.tick, 1000);
        this.setState({ running: true });
    };
    stop = () => { this.stopTick(); this.setState({ running: false }); };
    reset = () => this.setState({ seconds: 0 });

    render() {
        const { seconds, running } = this.state;
        return (
            <div>
                <h3>Class Timer</h3>
                <div className="timer">
                    <div className={`value ${running ? "" : "stopped"}`}>{seconds}s</div>
                    <div className="buttons">
                        <button onClick={this.start}>Start</button>
                        <button onClick={this.stop}>Stop</button>
                        <button onClick={this.reset}>Reset</button>
                    </div>
                </div>
            </div>
        );
    }
}
