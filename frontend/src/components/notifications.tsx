import {FontAwesomeIcon} from '@fortawesome/react-fontawesome'
import {faBell} from '@fortawesome/free-solid-svg-icons'
import { useEffect, useRef, useState } from 'react'
export default function Notifications() {
    const [isactive, setIsActive] = useState(false);
    const containerRef = useRef<HTMLDivElement|null>(null)
    const [notifications] = useState([
        { id: 1, text: 'BTC price up 5%' },
        { id: 2, text: 'ETH price down 2%' },
        { id: 3, text: 'Order #1234 filled' },
        { id: 4, text: 'New login from Chrome' },
        { id: 5, text: 'Portfolio updated' },
        { id: 6, text: 'Security alert: 2FA enabled' },
    ]);
    const [read, setRead] = useState(false);

    const handleMarkAll = () => {
        setRead(true);
    };
    const handleClose = () => {
        setIsActive(false);
    };

    useEffect(()=>{
        if(!isactive){
            return
        }
        function handleClickOutside(e:MouseEvent){
            if(containerRef.current && !containerRef.current.contains(e.target as Node)){
                setIsActive(false)
            }
        }

        document.addEventListener("mousedown", handleClickOutside)

        return () => {document.removeEventListener("mousedown", handleClickOutside)}

    },[isactive])

    return (
        <div className="relative">
            <div onClick={() => setIsActive(!isactive)} className="notification-icon cursor-pointer">
                <FontAwesomeIcon icon={faBell} />
            </div>
            {isactive && (
                <div ref={containerRef}
                    className="absolute right-0 mt-2 w-80 bg-white shadow-lg rounded-lg z-50 flex flex-col"
                    style={{ minWidth: 320 }}
                >
                    {/* Close button */}
                    <button
                        className="absolute top-2 right-2 text-gray-400 hover:text-gray-700 text-lg font-bold"
                        onClick={handleClose}
                    >
                        ×
                    </button>
                    <div className="px-4 pt-4 pb-2 font-semibold text-lg text-gray-800">Notifications</div>
                    <div className="flex-1 max-h-64 overflow-y-auto px-2 py-2">
                        {notifications.length === 0 ? (
                            <div className="text-center text-gray-400 py-8">No notifications</div>
                        ) : (
                            notifications.map((n) => (
                                <div
                                    key={n.id}
                                    className={`mb-2 last:mb-0 rounded-md px-4 py-3 bg-gray-100 flex items-center shadow-sm transition-colors ${read ? 'opacity-60' : 'hover:bg-blue-200'}`}
                                >
                                    <span className="text-gray-700 text-sm">{n.text}</span>
                                </div>
                            ))
                        )}
                    </div>
                    {/* Mark all as read button */}
                    <div className="flex justify-end px-4 pb-3">
                        <button
                            className="text-xs bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700 transition-colors shadow"
                            onClick={handleMarkAll}
                            disabled={read}
                        >
                            Mark all as read
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
// ...existing code...