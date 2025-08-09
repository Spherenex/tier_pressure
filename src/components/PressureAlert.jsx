import React from "react";
import "./PressureAlert.css";

export default function PressureAlert({ value, min, max, label }) {
    if (value === null) return null;

    if (value < min) {
        return (
            <div className="alert alert-low">
                {label} pressure too low: {value} PSI
            </div>
        );
    } else if (value > max) {
        return (
            <div className="alert alert-high">
                {label} pressure too high: {value} PSI
            </div>
        );
    }

    return null;
}