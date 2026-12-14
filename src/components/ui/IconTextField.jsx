import TextField from "@mui/material/TextField";
import InputAdornment from "@mui/material/InputAdornment";

function IconTextField({ icon, InputProps = {}, sx, ...props }) {
  const isDateOrTime = props.type === "date" || props.type === "time";

  return (
    <TextField
      variant="outlined"
      fullWidth
      inputProps={isDateOrTime ? { onClick: (e) => e.target.showPicker?.() } : undefined}
      InputProps={{
        ...(icon && {
          startAdornment: (
            <InputAdornment position="start" sx={{ color: "text.secondary" }}>
              {icon}
            </InputAdornment>
          ),
        }),
        ...InputProps,
      }}
      sx={Array.isArray(sx) ? sx : sx ? [sx] : []}
      {...props}
    />
  );
}

export default IconTextField;
