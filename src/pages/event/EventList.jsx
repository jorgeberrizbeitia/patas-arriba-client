import { useState, useEffect, useRef } from "react";

import service from "@service/config";
import Loading from "@components/ui/Loading";
import EventCard from "@components/event/EventCard";

import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import Typography from "@mui/material/Typography";

import { useNavigate } from "react-router-dom";

const EVENT_BATCH_SIZE = 20;

function EventList() {

  const navigate = useNavigate()

  const [isLoading, setIsLoading] = useState(true);
  const [events, setEvents] = useState([]);
  const [timeFrame, setTimeFrame] = useState("upcoming");
  const [hasLoadedAllEvents, setHasLoadedAllEvents] = useState(false);
  const [visibleCount, setVisibleCount] = useState(EVENT_BATCH_SIZE);
  const loadMoreRef = useRef(null);

  useEffect(() => {
    service.get(`/event?upcoming=true`)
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

  const handleTimeFrameChange = (_, value) => {
    if (!value) return;

    setTimeFrame(value);
    setVisibleCount(EVENT_BATCH_SIZE);

    if (value === "past" && !hasLoadedAllEvents) {
      setIsLoading(true);
      service.get(`/event`)
        .then(response => {
          setEvents(response.data);
          setHasLoadedAllEvents(true);
          setIsLoading(false);
        })
        .catch(() => navigate("/server-error"));
    }
  };

  const eventsToDisplay = timeFrame === "upcoming"
    ? events.filter((event) => new Date(event.date) >= today)
    : events.filter((event) => new Date(event.date) < today).reverse();
  const totalEvents = eventsToDisplay.length;
  const visibleEvents = eventsToDisplay.slice(0, visibleCount);

  useEffect(() => {
    const sentinel = loadMoreRef.current;
    if (!sentinel || isLoading || visibleCount >= totalEvents) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisibleCount((count) => Math.min(count + EVENT_BATCH_SIZE, totalEvents));
      }
    });

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [isLoading, totalEvents, visibleCount]);

  return (
    <>

      <Typography variant="h4" gutterBottom>Aquí verás todos los eventos</Typography>

      <br />

      <ToggleButtonGroup
        value={timeFrame}
        exclusive
        fullWidth
        size="small"
        onChange={handleTimeFrameChange}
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

      {isLoading ? <Loading /> : visibleEvents.map((event) => <EventCard key={event._id} event={event}/>)}

      {!isLoading && visibleCount < totalEvents && (
        <div ref={loadMoreRef} style={{ height: 1 }} />
      )}

      {!isLoading && eventsToDisplay.length === 0 && (
        <Typography>No se han encontrado eventos</Typography>
      )}

    </>
  );
}

export default EventList;
