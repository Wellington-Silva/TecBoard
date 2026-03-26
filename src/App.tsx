import './App.css'
import { useState } from 'react';
import { Theme } from './components/Theme';
import { Banner } from './components/Banner';
import { EventCard } from './components/EventCard';
import { EventForm } from './components/EventForm';

function App() {

    const themes = [
        { id: 1, name: "Front-end" },
        { id: 2, name: "Back-end" },
        { id: 3, name: "DevOps" },
        { id: 4, name: "Inteligência Artificial" },
        { id: 5, name: "data science" },
        { id: 6, name: "cloud" }
    ];

    const [events, setEvents] = useState([
        {
            cover: "https://raw.githubusercontent.com/viniciosneves/tecboard-assets/refs/heads/main/imagem_1.png",
            theme: themes[0],
            date: new Date(),
            title: "Mulheres no Front"
        },
    ]);

    function addEvent(event: any) {
        setEvents([...events, event]);
    };

    return (
        <main className="App">
            <header>
                <img src="/logo.png" alt="logo" />
            </header>
            <Banner />
            <EventForm themes={themes} onEventSubmit={addEvent} />
            <section className="container">
                {themes.map((theme) => {
                    if (!events.some((event) => { return event.theme.id === theme.id })) {
                        return null;
                    }
                    return (
                        <section key={theme.id}>
                            <Theme theme={theme} />
                            <div className="events">
                            {
                                events
                                .filter((event) => { return event.theme.id === theme.id })
                                .map((event, index) => {
                                    return <EventCard event={event} key={index} />
                                })
                            }
                            </div>
                        </section>
                    );
                })}
            </section>
        </main>
    )
}

export default App;