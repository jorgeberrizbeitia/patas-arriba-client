import TextField from "@mui/material/TextField";
import InputAdornment from "@mui/material/InputAdornment";

function IconTextField({ icon, slotProps = {}, sx, ...props }) {
  const isDateOrTime = props.type === "date" || props.type === "time";

  return (
    <TextField
      variant="outlined"
      fullWidth
      slotProps={{
        ...slotProps,
        input: {
          ...(isDateOrTime && { onClick: (e) => e.target.showPicker?.() }),
          ...(icon && {
            startAdornment: (
              <InputAdornment position="start" sx={{ color: "text.secondary" }}>
                {icon}
              </InputAdornment>
            ),
          }),
          ...slotProps.input,
        },
      }}
      sx={Array.isArray(sx) ? sx : sx ? [sx] : []}
      {...props}
    />
  );
}

export default IconTextField;
