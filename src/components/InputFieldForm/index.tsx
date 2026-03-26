import './style.css';

export function InputFieldForm(props: React.InputHTMLAttributes<HTMLInputElement>) {
    return (
        <input className='input-field-form' {...props} />
    )
};