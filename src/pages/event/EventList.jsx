import { useState, useEffect } from "react";

import service from "@service/config";
import Loading from "@components/ui/Loading";
import EventCard from "@components/event/EventCard";

import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import Typography from "@mui/material/Typography";

import { useNavigate } from "react-router-dom";

function EventList() {

  const navigate = useNavigate()

  const [isLoading, setIsLoading] = useState(true);
  const [events, setEvents] = useState([]);
  const [timeFrame, setTimeFrame] = useState("upcoming");

  useEffect(() => {
    service.get("/event")
      .then(response => {
        setEvents(response.data);
        setIsLoading(false);
      })
      .catch(() => navigate("/server-error"));
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const today = new Date()
  today.setHours(0, 0, 0, 0);
  //* Above will include events for the same day. FE and BE won't allow them to join if they are in the last a few hours.

  const eventsToDisplay = timeFrame === "upcoming"
    ? events.filter((event) => new Date(event.date) >= today)
    : events.filter((event) => new Date(event.date) < today).reverse();

  return (
    <>

      <Typography variant="h4" gutterBottom>¡Bienvenido!<br />Aquí verás todos los eventos</Typography>

      <br />

      <ToggleButtonGroup
        value={timeFrame}
        exclusive
        fullWidth
        size="small"
        onChange={(_, v) => v && setTimeFrame(v)}
        sx={{
          mb: 2,
          borderRadius: '12px',
          '& .MuiToggleButton-root': {
            color: 'text.secondary',
          },
          '& .MuiToggleButton-root:first-of-type': { borderRadius: '12px 0 0 12px' },
          '& .MuiToggleButton-root:last-of-type': { borderRadius: '0 12px 12px 0' },
          '& .MuiToggleButton-root.Mui-selected': {
            bgcolor: 'primary.main',
            color: '#000',
            '&:hover': { bgcolor: 'primary.darker' },
          },
        }}
      >
        <ToggleButton value="upcoming">Próximos</ToggleButton>
        <ToggleButton value="past">Pasados</ToggleButton>
      </ToggleButtonGroup>

      {isLoading ? <Loading /> : eventsToDisplay.map((event) => <EventCard key={event._id} event={event}/>)}

      {!isLoading && eventsToDisplay.length === 0 && (
        <Typography>No se han encontrado eventos</Typography>
      )}

    </>
  );
}

export default EventList;
