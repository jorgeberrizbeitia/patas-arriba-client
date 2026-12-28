import { useState, useEffect, useContext } from "react";
import validateField from "@utils/validateField";
import service from "@service/config";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "@context/auth.context";

import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import LoadingButton from '@mui/lab/LoadingButton';
import InputAdornment from "@mui/material/InputAdornment";
import IconButton from "@mui/material/IconButton";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import Alert from "@mui/material/Alert";
import AccountCircleOutlinedIcon from "@mui/icons-material/AccountCircleOutlined";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import GoBack from "@components/navigation/GoBack";
import IconTextField from "@components/ui/IconTextField";

function Login() {
  const navigate = useNavigate();
  const { authenticateUser } = useContext(AuthContext);

  const [credential, setCredential] = useState({
    value: "",
    error: null,
    hasUserInteracted: false,
  });
  const [password, setPassword] = useState({
    value: "",
    error: null,
    hasUserInteracted: false,
  });

  const [showPassword, setShowPassword] = useState(false);
  const [serverError, setServerError] = useState();
  const [canSubmit, setCanSubmit] = useState(false);
  const [isSending, setIsSending] = useState(false);

  const handleCredential = (e) => {
    const updatedstate = validateField(e.target.value, credential, true);
    setCredential(updatedstate);
  };

  const handlePassword = (e) => {
    const updatedstate = validateField(e.target.value, password, true);
    setPassword(updatedstate);
  };

  useEffect(() => {
    // this useEffect CDU will verify when all fields were touched and have no errors and allow submit

    const allFormStates = [credential, password];

    const allStatesInteracted = allFormStates.every((e) => e.hasUserInteracted);
    const allStatesWithoutErrors = allFormStates.every((e) => !e.error);

    if (allStatesInteracted && allStatesWithoutErrors) {
      if (canSubmit === false) setCanSubmit(true);
    } else {
      if (canSubmit === true) setCanSubmit(false);
    }
  }, [credential, password]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSending(true)
    
    try {
      const response = await service.post("/auth/login", {
        credential: credential.value,
        password: password.value,
      });

      localStorage.setItem("authToken", response.data.authToken);

      await authenticateUser();

      navigate("/");
    } catch (error) {
      const errorCode = error?.response?.status;
      const errorMessage = error?.response?.data?.errorMessage;
      const errorField = error?.response?.data?.errorField;
      if (errorCode === 400 || errorCode === 401) {
        setServerError(errorMessage);
        if (errorField === "credential") {
          setCredential({ ...credential, error: errorMessage });
        } else if (errorField === "password") {
          setPassword({ ...password, error: errorMessage });
        }
        setTimeout(() => setServerError(null), 5000);
        setIsSending(false)
      } else {
        navigate("/server-error");
      }
    }
  };

  return (
    <>

      <GoBack to="/"/>

      <Box
        component="form"
        noValidate
        autoComplete="on"
        display="flex"
        flexDirection="column"
        width="100%" 
        onSubmit={handleSubmit}
      >
        <Typography variant="h4" gutterBottom>
          Acceso
        </Typography>

        <IconTextField
          label="Correo Electronico o Nombre de Usuario"
          icon={<AccountCircleOutlinedIcon />}
          value={credential.value}
          onChange={handleCredential}
          margin="normal"
          required
          error={credential.hasUserInteracted && credential.error !== null}
          helperText={credential.error}
        />

        <IconTextField
          label="Contraseña"
          type={showPassword ? "text" : "password"}
          icon={<LockOutlinedIcon />}
          value={password.value}
          onChange={handlePassword}
          margin="normal"
          required
          error={password.hasUserInteracted && password.error !== null}
          helperText={password.error}
          slotProps={{ input: {
            endAdornment: (
              <InputAdornment position="end">
                <IconButton
                  aria-label="toggle password visibility"
                  onClick={() => setShowPassword(!showPassword)}
                  onMouseDown={(e) => e.preventDefault()}
                  edge="end"
                >
                  {showPassword ? <VisibilityOff /> : <Visibility />}
                </IconButton>
              </InputAdornment>
            ),
          } }}
        />

        <LoadingButton loading={isSending} variant="contained" type="submit" disabled={!canSubmit}>
          Accede
        </LoadingButton>

        {serverError && <Alert sx={{mt: 2}} severity="error">{serverError}</Alert>}
      </Box>

      <Link style={{marginTop: "32px", marginBottom: "12px", color: "#5B8DB8"}} to="/password-forget">¿Olvidaste tu contraseña?</Link>
      <Link style={{marginBottom: "20px"}} to="/signup">Si no tienes cuenta, registrate aqui</Link>
    </>
  );
}

export default Login;
