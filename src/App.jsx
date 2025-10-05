import { useState } from "react";
import ClassTimer from "./components/ClassTimer.jsx";
import FuncTimer from "./components/FuncTimer.jsx";
import "./index.css";

export default function App() {
    const [showClass, setShowClass] = useState(true);
    const [showFunc, setShowFunc]   = useState(true);

    return (
        <div style={{ padding: 24, display: "grid", gap: 16 }}>
            <h2>Timers</h2>

            <div className="buttons">
                <button onClick={() => setShowClass((v) => !v)}>
                    {showClass ? "Unmount Class Timer" : "Mount Class Timer"}
                </button>
                <button onClick={() => setShowFunc((v) => !v)}>
                    {showFunc ? "Unmount Function Timer" : "Mount Function Timer"}
                </button>
            </div>

            {showClass && <ClassTimer />}
            {showFunc && <FuncTimer />}
        </div>
    );
}
