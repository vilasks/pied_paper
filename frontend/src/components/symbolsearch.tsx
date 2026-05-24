import {FontAwesomeIcon} from '@fortawesome/react-fontawesome';
import { faSearch } from '@fortawesome/free-solid-svg-icons'
import { useState } from 'react';
export default function SymbolSearch() {
    const [focused, setFocused] = useState(false);
    return (
        <div
            style={{
                outline: focused ? '2px solid #007bff' : 'none',
                borderRadius: '6px',
                display: 'flex',
                alignItems: 'center',
                padding: '4px 8px',
                border: !focused ? 'solid grey 1px': 'none'
            }}
        >
            <FontAwesomeIcon icon={faSearch} />
            <input
                type="text"
                placeholder="Search Symbol"
                style={{
                    outline: 'none',
                    border: 'none',
                    marginLeft: '8px',
                    background: 'transparent',
                    fontSize: '1rem',
                }}
                onFocus={() => setFocused(true)}
                onBlur={() => setFocused(false)}
            />
        </div>
    );
}