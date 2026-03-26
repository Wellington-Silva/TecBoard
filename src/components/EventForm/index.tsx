import { TitleForm } from "../TitleForm";
import { FieldForm } from "../FieldForm";
import { LabelForm } from "../LabelForm";
import { Dropdown } from "../Dropdown";
import { Button } from "../Button";
import { InputFieldForm } from "../InputFieldForm";
import './style.css';

type ThemesType = {
    id: number,
    name: string
};

type EventType = {
    cover: string,
    theme: ThemesType,
    date: Date,
    title: string
};

export function EventForm({ themes, onEventSubmit }: { themes: ThemesType[], onEventSubmit: (event: EventType) => void }) {

    function handleSubmit(formData: any) {
        const themeId = Number(formData.get('theme'));

        const selectedTheme = themes.find((item) => item.id === themeId);
        if (!selectedTheme) throw new Error("Tema inválido");

        const event: EventType = {
            cover: String(formData.get('cover') || ''),
            theme: selectedTheme,
            date: new Date(String(formData.get('date'))),
            title: String(formData.get('name') || '')
        };
        onEventSubmit(event);
    };

    return (
        <form className='event-form' action={handleSubmit}>
            <TitleForm>Preencha para criar um evento</TitleForm>
            <div className="fields">
                <FieldForm>
                    <LabelForm htmlFor="name">Qual o nome do evento?</LabelForm>
                    <InputFieldForm type="text" id='name' name="name" placeholder='Summer dev hits' />
                </FieldForm>
                <FieldForm>
                    <LabelForm htmlFor="cover">Qual endereço da imagem da capa?</LabelForm>
                    <InputFieldForm type="text" id='cover' name="cover" placeholder='https://...' />
                </FieldForm>
                <FieldForm>
                    <LabelForm htmlFor="date">Data do evento:</LabelForm>
                    <InputFieldForm type="date" id='date' name="date" placeholder='01/04/2026' />
                </FieldForm>
                <FieldForm>
                    <LabelForm htmlFor="theme">Tema do evento:</LabelForm>
                    <Dropdown id="theme" name="theme" items={themes} />
                </FieldForm>
                <div className="action">
                    <Button name="Criar Evento" />
                </div>
            </div>
        </form>
    )
};