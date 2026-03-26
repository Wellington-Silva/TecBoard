import './style.css';

export function Button({ name }: { name: string }) {
    return (
        <button className="button-form" type="submit">{name}</button>
    )
};