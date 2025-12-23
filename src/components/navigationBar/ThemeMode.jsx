import Switch from "@mui/material/Switch";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSun, faMoon } from "@fortawesome/free-solid-svg-icons";
import { useThemeContext } from "../../context/ThemeContext";
const ThemeMode = () => {
  const { mode, toggleTheme } = useThemeContext();
  return (
    <Switch
      checked={mode === "dark"}
      onChange={toggleTheme}
      checkedIcon={
        <FontAwesomeIcon
          icon={faMoon}
          style={{
            color: "var(--accent)",
            fontSize: "0.9rem",
          }}
        />
      }
      icon={
        <FontAwesomeIcon
          icon={faSun}
          style={{
            color: "var(--accent)",
            fontSize: "0.9rem",
          }}
        />
      }
      sx={{
        "& .MuiSwitch-thumb": {
          backgroundColor: "var(--accent)",
        },
        "& .MuiSwitch-track": {
          backgroundColor: "rgba(var(--accent-rgb), 0.3)",
        },
        "&.Mui-checked .MuiSwitch-track": {
          backgroundColor: "rgba(var(--accent-rgb), 0.4)",
        },
      }}
    />
  );
};
export default ThemeMode;
