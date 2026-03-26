import './style.css';

export function LabelForm({ children, htmlFor }: { children: React.ReactNode, htmlFor: string }) {
    return (
        <label className='label-form' htmlFor={htmlFor}>{children}</label>
    )
};