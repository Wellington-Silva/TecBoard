import './style.css';

type ItemsType = {
    id: number,
    name: string
};

type DropdownProps = {
    items: ItemsType[];
} & React.SelectHTMLAttributes<HTMLSelectElement>;

export function Dropdown({ items, ...props }: DropdownProps) {
    return (
        <select className="select-form" {...props} defaultValue="">
            <option value="" disabled>Selecione uma opção</option>
            {
                items.map((item) => {
                    return (
                        <option key={item.id} value={item.id}>
                            {item.name}
                        </option>
                    )
                })
            }
        </select>
    )
};