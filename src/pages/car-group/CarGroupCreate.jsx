import { useState, useEffect } from "react"
import { useNavigate, useParams } from "react-router-dom";
import service from "@service/config";

import GoBack from "@components/navigation/GoBack";

// MUI Components
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Alert from '@mui/material/Alert';
import EventSeatOutlinedIcon from "@mui/icons-material/EventSeatOutlined";
import DirectionsCarOutlinedIcon from "@mui/icons-material/DirectionsCarOutlined";
import PaletteOutlinedIcon from "@mui/icons-material/PaletteOutlined";
import PlaceOutlinedIcon from "@mui/icons-material/PlaceOutlined";
import AccessTimeOutlinedIcon from "@mui/icons-material/AccessTimeOutlined";
import IconTextField from "@components/ui/IconTextField";

function CarGroupCreate() {

  const { eventId } = useParams()

  const navigate = useNavigate()

  const [ roomAvailable, setRoomAvailable ] = useState({value: "", error: null, hasUserInteracted: false})
  const [ pickupLocation, setPickupLocation ] = useState({value: "", error: null, hasUserInteracted: false})
  const [ pickupTime, setPickupTime ] = useState({value: "", error: null, hasUserInteracted: false})
  const [ carBrand, setCarBrand ] = useState({value: "", error: null, hasUserInteracted: false})
  const [ carColor, setCarColor ] = useState({value: "", error: null, hasUserInteracted: false})

  const [ canSubmit, setCanSubmit ] = useState(false)
  const [ serverError, setServerError] = useState();

  useEffect(() => {
    // this useEffect CDU will verify when all fields were touched and have no errors and allow submit
    const allFormStates = [roomAvailable, pickupLocation, pickupTime, carBrand, carColor]

    const allStatesInteracted = allFormStates.every((e) => e.hasUserInteracted)
    const allStatesWithoutErrors = allFormStates.every((e) => !e.error)

    if (allStatesInteracted && allStatesWithoutErrors) {
      if (canSubmit === false) setCanSubmit(true)
    } else {
      if (canSubmit === true) setCanSubmit(false)
    }
  }, [roomAvailable, pickupLocation, pickupTime])

  const handleRoomAvailable = (e) => {
    //todo validate number
    setRoomAvailable({...roomAvailable, value: e.target.value, hasUserInteracted: true})
  }

  const handlePickupLocation = (e) => {
    //todo validate length
    setPickupLocation({...pickupLocation, value: e.target.value, hasUserInteracted: true})
  }

  const handlePickupTime = (e) => {
    //todo validate time format
    setPickupTime({...pickupTime, value: e.target.value, hasUserInteracted: true})
  }

  const handleCarBrand = (e) => {
    //todo validate time format
    setCarBrand({...carBrand, value: e.target.value, hasUserInteracted: true})
  }

  const handleCarColor = (e) => {
    //todo validate time format
    setCarColor({...carColor, value: e.target.value, hasUserInteracted: true})
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    try {

      await service.post(`/car-group/${eventId}`, {
        roomAvailable: roomAvailable.value,
        pickupLocation: pickupLocation.value,
        pickupTime: pickupTime.value,
        carBrand: carBrand.value,
        carColor: carColor.value,
      })
      navigate(`/event/${eventId}`)

    } catch (error) {
      navigate("/server-error")
    }

  }

  return (
    <>

    <GoBack to={`/event/${eventId}`}/>      

    <Box 
      component="form" 
      noValidate 
      autoComplete="on" 
      display="flex" 
      flexDirection="column"
      width="100%"
    >

      <Typography variant="h6" gutterBottom>
        Crea un grupo de coche
      </Typography>

      <Alert severity="info" sx={{my: 1}}>Todos los campos se pueden modificar luego</Alert>

      <IconTextField
        label="Plazas disponibles"
        icon={<EventSeatOutlinedIcon />}
        value={roomAvailable.value}
        onChange={handleRoomAvailable}
        margin="normal"
        type="number"
        required
        error={roomAvailable.hasUserInteracted && roomAvailable.error !== null}
        helperText={roomAvailable.error}
      />

      <IconTextField
        label="Marca y modelo del coche"
        icon={<DirectionsCarOutlinedIcon />}
        value={carBrand.value}
        onChange={handleCarBrand}
        margin="normal"
        required
        error={carBrand.hasUserInteracted && carBrand.error !== null}
        helperText={carBrand.error}
      />

      <IconTextField
        label="Color del coche"
        icon={<PaletteOutlinedIcon />}
        value={carColor.value}
        onChange={handleCarColor}
        margin="normal"
        required
        error={carColor.hasUserInteracted && carColor.error !== null}
        helperText={carColor.error}
      />

      <IconTextField
        label="Dirección de recogida"
        icon={<PlaceOutlinedIcon />}
        value={pickupLocation.value}
        onChange={handlePickupLocation}
        margin="normal"
        required
        error={pickupLocation.hasUserInteracted && pickupLocation.error !== null}
      />

      <IconTextField
        label="Hora de recogida"
        icon={<AccessTimeOutlinedIcon />}
        value={pickupTime.value}
        onChange={handlePickupTime}
        margin="normal"
        type="time"
        required
        error={pickupTime.hasUserInteracted && pickupTime.error !== null}
        helperText="La fecha será la del evento"
        InputLabelProps={{ shrink: true }}
      />

      <Button 
        variant="contained" 
        type="submit"
        disabled={!canSubmit}
        onClick={handleSubmit}
        sx={{my: 2}}
      >Crear Grupo de coche</Button>

      {serverError && <Alert severity="error">{serverError}</Alert>}

    </Box>

  </>
  )
}

export default CarGroupCreate