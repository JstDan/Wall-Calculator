import { useState } from 'react';
import styles from './calculatorWalls.module.css';

export default function WallCalculator() {
    const [width, setWidth] = useState("");
    const [height, setHeight] = useState("");
    const [waste, setWaste] = useState("0");
    const [openings, setOpenings] = useState([]);
    const [showResults, setShowResults] = useState(false);
    const [openingWidth, setOpeningWidth] = useState("");
    const [openingHeight, setOpeningHeight] = useState("");

    const addOpening = () => {
        const [w, h] = [openingWidth, openingHeight]
            .map(toNumber)
            .map(v => (v > 0 ? v : null));
        if (!w || !h) return;
        setOpenings(prev => [...prev, { w, h }]);
        setOpeningWidth("");
        setOpeningHeight("");
        setShowResults(false);
    }


    const toNumber = (val) => {
        if (val === "" || val == null) return 0;
        const n = parseFloat(String(val).replace(",", "."));
        return isNaN(n) ? 0 : n;
    }

    const wallArea = Math.max(0, toNumber(width) * toNumber(height));
    const openingsListArea = openings.reduce(
        (sum, o) => sum + Math.max(0, toNumber(o.w) * toNumber(o.h)),
        0
    );
    const pendingOpeningArea = (toNumber(openingWidth) > 0 && toNumber(openingHeight) > 0)
        ? toNumber(openingWidth) * toNumber(openingHeight)
        : 0;
    const openingsArea = openingsListArea + pendingOpeningArea;
    const openingsLinear = openings.reduce((sum, o) => sum + 2 *
        (toNumber(o.w) + toNumber(o.h)),
        0
    ) + ((toNumber(openingWidth) > 0 &&
        toNumber(openingHeight) > 0) ? 2 *
    (toNumber(openingWidth) + toNumber(openingHeight)) : 0);
    const netArea = Math.max(0, wallArea - openingsArea);
    const netWithWaste = netArea + (openingsLinear * 0.3)
    return (
        <div>
            <h3>Room Dimenssions </h3>
            <label className={styles.label}>
                <div className={styles.Wrapper}>
                    Width (m):
                    <input
                        className={styles.input}
                        type="number"
                        value={width}
                        onChange={(e) => { setWidth(e.target.value); setShowResults(false); }}
                        placeholder="Add Width"
                    />
                </div>
                <div className={styles.Wrapper}>
                    Height(m):
                    <input
                        className={styles.input}
                        type="number"
                        value={height}
                        onChange={(e) => { setHeight(e.target.value); setShowResults(false); }}
                        placeholder="Add Height"
                    />
                </div>
            </label>
            {/* Opening area container */}
            <div>
                <h3>Openings (Door/Windows)</h3>
                <label className={styles.label}>
                    <div className={styles.Wrapper}>
                        Opening Width (m):
                        <input
                            className={styles.input}
                            type="number"
                            step="any"
                            min="0"
                            value={openingWidth}
                            onChange={(e) => { setOpeningWidth(e.target.value); setShowResults(false); }}
                            placeholder="Add opening width"
                        />
                    </div>
                    <div className={styles.Wrapper}>
                        Opening Height (m):
                        <input
                            className={styles.input}
                            type="number"
                            step="any"
                            min="0"
                            value={openingHeight}
                            onChange={(e) => { setOpeningHeight(e.target.value); setShowResults(false); }}
                            placeholder="Add opening height"
                        />
                    </div>
                </label>
                {openings.length > 0 && (
                    <ul>
                        {openings.map((o, i) => (
                            <li key={i}>
                                {o.w}m × {o.h}m = {(toNumber(o.w) * toNumber(o.h)).toFixed(2)} m²
                            </li>
                        ))}
                    </ul>
                )}
            </div>
            <button className={styles.buttonCalculate}
                onClick={() => setShowResults(true)}>
                Calculate
            </button>
            {showResults && (
                <div>
                    <h3>Results:</h3>
                    <p>Wall Area: {wallArea.toFixed(2)} m²</p>
                    <p>Opening Area: {openingsArea.toFixed(2)} m²</p>
                    <p>Openings Linear (m): {openingsLinear.toFixed(2)}</p>
                    <p>Net Area: {netArea.toFixed(2)} m²</p>
                    <p>Waste: {netWithWaste.toFixed(2)} m²</p>
                </div>
            )}
        </div>

    )



}