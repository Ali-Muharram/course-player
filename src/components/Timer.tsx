import { AlarmClock } from "lucide-react";
import { useEffect, useState } from "react";


export default function CountdownTimer() {
    const [timeLeft, setTimeLeft] = useState(10 * 60); 

    useEffect(() => {
        const timer = setInterval(() => {
            setTimeLeft((prev) => {
                if (prev <= 1) {
                    clearInterval(timer);
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    const minutes = String(Math.floor(timeLeft / 60)).padStart(2, "0");
    const seconds = String(timeLeft % 60).padStart(2, "0");

    return (
        <div className="bg-yellow-400 w-fit text-white mx-auto shadow text-sm font-bold justify-center rounded-md flex items-center gap-2 px-6 pt-1 shadow-sm shadow-yellow-400 text-lg select-none">
            <AlarmClock className="mb-1" size={20}  />
            {minutes}:{seconds}
        </div>
    );
}
