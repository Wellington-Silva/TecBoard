import './style.css';

export function FieldForm({ children }: { children: React.ReactNode }) {
    return (
        <fieldset className='field-form'>
            {children}
        </fieldset>
    )
};