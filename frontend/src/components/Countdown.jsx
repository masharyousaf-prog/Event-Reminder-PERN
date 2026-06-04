import { useState, useEffect } from 'react';
import { Clock, AlertCircle } from 'lucide-react';

const CountdownTimer = ({ reminderTime }) => {
    const [timeLeft, setTimeLeft] = useState('');
    const [isUrgent, setIsUrgent] = useState(false);

    useEffect(() => {
        const interval = setInterval(() => {
            const distance = new Date(reminderTime).getTime() - new Date().getTime();
            
            if (distance < 0) {
                clearInterval(interval);
                setTimeLeft('Event Passed');
                setIsUrgent(true);
                return;
            }

            // If less than 24 hours, mark as urgent
            if (distance < 86400000) setIsUrgent(true);
            else setIsUrgent(false);

            const d = Math.floor(distance / (1000 * 60 * 60 * 24));
            const h = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const m = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
            const s = Math.floor((distance % (1000 * 60)) / 1000);
            
            setTimeLeft(`${d}d ${h}h ${m}m ${s}s`);
        }, 1000);
        return () => clearInterval(interval);
    }, [reminderTime]);

    return (
        <div className={`timer-badge ${isUrgent ? 'urgent' : ''}`}>
            {isUrgent ? <AlertCircle size={16} /> : <Clock size={16} />}
            <span>{timeLeft}</span>
        </div>
    );
};

export default CountdownTimer;