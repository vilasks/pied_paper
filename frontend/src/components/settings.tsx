import {FontAwesomeIcon} from '@fortawesome/react-fontawesome'
import {faGear} from '@fortawesome/free-solid-svg-icons'
import {useState, useRef, useEffect} from 'react'
export default function Settings() {
    const [isActive, setIsActive] = useState(false);
    const [settings] = useState([
        { id: 1, title: "Change Password" },
        { id: 2, title: "Enable Two-Factor Authentication" },
        { id: 3, title: "Notification Preferences" },
        { id: 4, title: "Privacy Settings" },
        { id: 5, title: "Language & Region" },
    ]);
    const popupRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!isActive) return;
        function handleClickOutside(e: MouseEvent) {
            if (popupRef.current && !popupRef.current.contains(e.target as Node)) {
                setIsActive(false);
            }
        }
        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [isActive]);
    return (
        <>
            <div className="settings-icon relative">
                <div onClick={() => setIsActive(!isActive)}>
                    <FontAwesomeIcon icon={faGear} />
                </div>
                {isActive && (
                    <div ref={popupRef} className="absolute w-80 right-0 shadow-sm bg-white rounded-lg z-50 p-2">
                        <div className="relative p-2">
                            <h1 className="font-bold">Settings</h1>
                            <button className="absolute top-0 right-0 p-2 text-2xl opacity-50 hover:opacity-100" onClick={() => setIsActive(false)}>×</button>
                        </div>
                        <div className="flex flex-col gap-2">
                            {settings.map(setting => (
                                <p key={setting.id} className="text-md p-2 text-strong bg-blue-50 hover:bg-blue-200 shadow-sm rounded cursor-pointer">
                                    {setting.title}
                                </p>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </>
    );
}
// ...existing code...