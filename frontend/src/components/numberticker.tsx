import { motion } from 'framer-motion';
export default function NumberTicker({ value }) {
    return (
        <span style={{ display: 'inline-flex', alignItems: 'center', lineHeight: 1 }}>
            {String(value).split('').map((char, i) => {
                const isDigit = !isNaN(Number(char)) && char !== ' ' && char !== ',' && char !== '.';
                if (!isDigit) {
                    return <span key={i} style={{ display: 'inline-block' }}>{char}</span>;
                }
                const digit = parseInt(char, 10);
                return (
                    <span key={i} style={{ display: 'inline-flex', position: 'relative', overflow: 'hidden', height: '1em' }}>
                        <span style={{ visibility: 'hidden' }}>0</span>
                        <motion.span
                            initial={false}
                            animate={{ y: `-${digit * 10}%` }}
                            transition={{ duration: 0.3, ease: 'easeOut' }}
                            style={{
                                position: 'absolute',
                                top: 0,
                                left: 0,
                                right: 0,
                                display: 'flex',
                                flexDirection: 'column',
                            }}
                        >
                            {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
                                <span key={n} style={{ height: '1em', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                    {n}
                                </span>
                            ))}
                        </motion.span>
                    </span>
                );
            })}
        </span>
    );
};