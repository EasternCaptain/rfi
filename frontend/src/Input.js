import styles from './Input.module.css'; 

export default function Input({labelText, type, placeholder, pattern, onChange, value}) {
    return (
        <div className={styles.container}>
            <label className={styles.label}>{labelText}</label>
            <input 
            type={type} 
            placeholder={placeholder} 
            pattern={pattern} 
            onChange={onChange}
            value={value} 
            className={styles.input}
            />
        </div>
    )
}