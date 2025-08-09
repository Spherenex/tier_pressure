// import { useState, useEffect } from "react";
// import { database, ref, onValue } from "./firebase";

// // Parses pressure data object, removing _seq and negative values
// function parsePressureData(dataObj) {
//     return Object.entries(dataObj || {})
//         .filter(([key, _]) => !key.startsWith("_seq"))
//         .map(([_, value]) => Math.max(0, Number(value) || 0));
// }

// export function useTireData() {
//     const [current, setCurrent] = useState({ front: null, rear: null });
//     const [frontData, setFrontData] = useState([]);
//     const [rearData, setRearData] = useState([]);

//     useEffect(() => {
//         // Current pressures
//         const currRef = ref(database, "15_Tire_Pressure/0_Current_Tire_Pressure");
//         onValue(currRef, snap => {
//             const val = snap.val();
//             if (val) {
//                 setCurrent({
//                     front: Math.max(0, Number(val.Frount_Presure) || 0),
//                     rear: Math.max(0, Number(val.Rear_Presure) || 0)
//                 });
//             }
//         });

//         // Front historical data
//         const frDataRef = ref(database, "15_Tire_Pressure/1_Frount_Data");
//         onValue(frDataRef, snap => {
//             setFrontData(parsePressureData(snap.val()));
//         });

//         // Rear historical data
//         const rrDataRef = ref(database, "15_Tire_Pressure/2_Rear_Data");
//         onValue(rrDataRef, snap => {
//             setRearData(parsePressureData(snap.val()));
//         });
//     }, []);

//     return { current, frontData, rearData };
// }




import { useState, useEffect } from "react";
import { database, ref, onValue } from "./firebase";

// Parses pressure data object, removing _seq and converting to integers
function parsePressureData(dataObj) {
    return Object.entries(dataObj || {})
        .filter(([key, _]) => !key.startsWith("_seq"))
        .map(([_, value]) => {
            // Convert to number, ensure it's an integer, and ensure non-negative
            const numValue = Number(value);
            return Math.max(0, Number.isNaN(numValue) ? 0 : Math.round(numValue));
        });
}

export function useTireData() {
    const [current, setCurrent] = useState({ front: null, rear: null });
    const [frontData, setFrontData] = useState([]);
    const [rearData, setRearData] = useState([]);

    useEffect(() => {
        // Current pressures
        const currRef = ref(database, "15_Tire_Pressure/0_Current_Tire_Pressure");
        onValue(currRef, snap => {
            const val = snap.val();
            if (val) {
                setCurrent({
                    // Note: Keeping "Frount_Presure" as is since it matches the Firebase field name
                    // Convert to number, ensure it's an integer, and ensure non-negative
                    front: Math.max(0, Math.round(Number(val.Frount_Presure) || 0)),
                    rear: Math.max(0, Math.round(Number(val.Rear_Presure) || 0))
                });
            }
        });

        // Front historical data
        const frDataRef = ref(database, "15_Tire_Pressure/1_Frount_Data");
        onValue(frDataRef, snap => {
            setFrontData(parsePressureData(snap.val()));
        });

        // Rear historical data
        const rrDataRef = ref(database, "15_Tire_Pressure/2_Rear_Data");
        onValue(rrDataRef, snap => {
            setRearData(parsePressureData(snap.val()));
        });
    }, []);

    return { current, frontData, rearData };
}