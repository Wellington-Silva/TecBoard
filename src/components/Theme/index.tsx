import "./style.css";

type ThemeType = {
    id: number;
    name: string;
};

export function Theme({ theme }: { theme: ThemeType }) {
    return (
        <h3 className="title-theme">{theme.name}</h3>
    );
};