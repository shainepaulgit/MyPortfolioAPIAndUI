import { useState } from "react";
import { Button, Menu, MenuItem } from "@mui/material";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronUp, faChevronDown } from "@fortawesome/free-solid-svg-icons";
import { useThemeContext } from "../../context/ThemeContext";

const ThemeColor = () => {
  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);
  const { changeAccent, accentMap } = useThemeContext();

  const chevron = open ? faChevronUp : faChevronDown;

  return (
    <>
      <Button
        className="d-flex align-items-center gap-2 ms-3 rounded-pill"
        onClick={(e) => setAnchorEl(e.currentTarget)}
        variant="outlined"
      >
        <div
          className="p-2 rounded-circle bg-primary"
        ></div>
        <FontAwesomeIcon icon={chevron} />
      </Button>

      <Menu anchorEl={anchorEl} open={open} onClose={() => setAnchorEl(null)}>
        {Object.entries(accentMap).map(([key, c]) => (
          <MenuItem
            key={key}
            onClick={() => {
              changeAccent(key);
              setAnchorEl(null);
            }}
          >
            <div
              className="d-flex align-items-center gap-2"
              style={{ color: c.value }}
            >
              <span className="p-2 rounded-circle"
                style={{
                  backgroundColor: c.value
                }}
              />
              {c.name}
            </div>
          </MenuItem>
        ))}
      </Menu>
    </>
  );
};

export default ThemeColor;
