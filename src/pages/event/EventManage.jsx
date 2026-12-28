import GoBack from '@components/navigation/GoBack';
import Loading from '@components/ui/Loading';
import service from '@service/config';
import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom';
import Button from '@mui/material/Button'
import Link from '@mui/material/Link'
import Box from '@mui/material/Box'
import AttendeeTasks from '@components/attendee/AttendeeTasks';
import Typography from '@mui/material/Typography'
import formatDate from '@utils/formatDate';
import Alert from '@mui/material/Alert';
import AttendeeAttendance from '@components/attendee/AttendeeAttendance';
import AttendeeCarGroups from '@components/attendee/AttendeeCarGroups';

function EventManage() {

  const { eventId } = useParams() 
  const navigate = useNavigate()

  const [ isLoading, setIsLoading ] = useState(true);
  const [ event, setEvent ] = useState(null)
  const [ attendees, setAttendees ] = useState(null)
  const [ carGroups, setCarGroups ] = useState(null)

  //todo manage states with queries so back button works better
  const [ manageType, setManageType ] = useState(null)
  // editType 1: carGroups, 2: tasks, 3: attendance

  useEffect(() => {
    getEventDetails()
  }, [])

  const getEventDetails = async () => {
    if (!isLoading) setIsLoading(true)
    try {
      const response = await service.get(`/event/${eventId}`)
      setEvent(response.data.eventDetails)
      setCarGroups(response.data.carGroups)
      setAttendees(response.data.eventDetails.attendees)
      setIsLoading(false)

    } catch (error) {
      navigate("/server-error")
    }
  }

  if (isLoading) {
    return <Loading />
  }

  return (
    <>
    
      <GoBack to={`/event/${eventId}`} caption="evento"/> 

      <Typography variant="h4" fontWeight={700} gutterBottom>{event.title}</Typography>
      <Typography variant="body2" color="text.secondary" gutterBottom>{formatDate(event.date)}</Typography>
      <Typography variant="h5" gutterBottom>¿Qué quieres gestionar?</Typography>

      {event.status !== "closed" && <Alert severity='warning'>Este evento no ha sido cerrado aun. Si un participante sale del evento la asistancia y tarea de ese usuario se perderá. Considera cerrar el evento <Link onClick={() => navigate(`/event/${event._id}/edit`)} >aqui</Link>  primero antes de asignar tareas y/o marcar la asistencia.</Alert>}

      <Box width="100%" display="flex" flexDirection="column" gap={1} pb={2} mt={2}>

        {event.hasCarOrganization && <Button
          fullWidth
          onClick={() => setManageType(1)}
          variant={manageType === 1 ? "contained" : "outlined"}
          color="info"
        >Participantes por coches</Button>}

        {event.hasTaskAssignments && <Button
          fullWidth
          onClick={() => setManageType(2)}
          variant={manageType === 2 ? "contained" : "outlined"}
          color="info"
        >Asignar tareas</Button>}

        <Button
          fullWidth
          onClick={() => setManageType(3)}
          variant={manageType === 3 ? "contained" : "outlined"}
          color="info"
        >Marcar asistencia</Button>

      </Box>

      {manageType === 1 && <AttendeeCarGroups attendees={attendees} carGroups={carGroups}/>}
      {manageType === 2 && <AttendeeTasks attendees={attendees} setAttendees={setAttendees}/>}
      {manageType === 3 && <AttendeeAttendance attendees={attendees} setAttendees={setAttendees}/>}

    </>
  )
}

export default EventManage