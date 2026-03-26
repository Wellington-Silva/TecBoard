import './style.css';

export function TitleForm({ children }: { children: string }) {
    return (
        <h2 className='title-form'>{children}</h2>
    )
};