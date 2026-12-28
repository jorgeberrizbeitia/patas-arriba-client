import { useContext, useState } from 'react'
import Button from '@mui/material/Button'
import Box from '@mui/material/Box'
import IconTextField from '@components/ui/IconTextField'
import CloseIcon from '@mui/icons-material/Close';
import CheckIcon from '@mui/icons-material/Check';
import service from '@service/config';
import { AuthContext } from '@context/auth.context';
import CircularProgress from '@mui/material/CircularProgress';
import { useNavigate } from 'react-router-dom';


function UpdateSingleField({value, setPropertyToEdit, propertyToEdit}) {

  const { setLoggedUser } = useContext(AuthContext)
  const navigate = useNavigate()

  const [ input, setInput ] = useState({value: value, error: null})
  const [ isUpdating, setIsUpdating ] = useState(false)

  const handleSubmit = async () => {
    setIsUpdating(true)

    try {
      const response = await service.patch(`/user/${propertyToEdit}`, {[propertyToEdit]: input.value})
        
      setLoggedUser(response.data)
      setIsUpdating(false)
      setPropertyToEdit(null)

    } catch (error) {
      const errorCode = error?.response?.status
      const errorMessage = error?.response?.data?.errorMessage
      if (errorCode === 400) {
        setInput({...input, error: errorMessage})
        setIsUpdating(false)
      } else {
        navigate("/server-error")
      }
      
    }

  }

  return (
    <Box >
      <IconTextField
        value={input.value}
        onChange={(e) => setInput({value: e.target.value, error: null})}
        error={input.error !== null}
        helperText={input.error}
        slotProps={{ input: {
          endAdornment: isUpdating && <CircularProgress size={35} />,
        } }}
      />
      <Box display="flex" gap={1} mt={1}>
        <Button sx={{ flex: 1 }} variant="outlined" color="success" startIcon={<CheckIcon />} onClick={handleSubmit} disabled={isUpdating}>
          Aceptar
        </Button>
        <Button sx={{ flex: 1 }} variant="outlined" color="error" startIcon={<CloseIcon />} onClick={() => setPropertyToEdit(null)} disabled={isUpdating}>
          Cancelar
        </Button>
      </Box>
    </Box>
  )
}

export default UpdateSingleField