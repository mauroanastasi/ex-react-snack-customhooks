import { useState, useEffect } from "react";

export default function useDate() {

    const [nuovaData, setNuovaData] = useState(new Date())

    useEffect(() => {
        const timer = setInterval(() => {
            setNuovaData(new Date())
        }, 1000)

        return () => {
            clearInterval(timer)
        }

    }, [])

    return nuovaData
}