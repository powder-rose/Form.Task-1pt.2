import { forwardRef } from 'react';
import styles from './field.module.css';

export const Field = forwardRef(({ error, ...props }, ref) => {
    return (
        <div>
            <input ref={ref} {...props} />
            {error && <div className={styles.error}>{error}</div>}
        </div>
    );
});