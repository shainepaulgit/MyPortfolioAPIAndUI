import { useThemeContext } from "../../context/ThemeContext";
import {
  Button as MuiButton,
  TextField,
  Switch,
  Checkbox,
  Radio,
  Slider,
  Chip,
  LinearProgress,
  CircularProgress,
  Alert,
  Card,
  CardContent,
  Typography,
} from "@mui/material";

export default function SamplePage() {
  const { mode, toggleTheme, accent, changeAccent } = useThemeContext();
  const accents = ["green", "pink", "red", "blue", "violet", "orange"];
  const buttons = [
    "primary",
    "secondary",
    "success",
    "danger",
    "warning",
    "info",
  ];

  return (
    <div className="container py-4">
      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3 className="fw-bold mb-0 text-primary bg-light border border-primary border-4">🎨 Unified Theme System</h3>
        <button className="btn btn-outline-blue btn-sm">bossing</button>
        <button className="btn btn-blue btn-sm">Hello</button>
        <a href="#">Hello bossing</a>
        <div className="d-flex gap-2">
          <select
            className="form-select"
            value={accent}
            onChange={(e) => changeAccent(e.target.value)}
          >
            {accents.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          <button
            className={`btn btn-${mode === "light" ? "dark" : "light"}`}
            onClick={toggleTheme}
          >
            {mode === "light" ? "🌙 Dark" : "☀️ Light"}
          </button>
        </div>
      </div>

      {/* Bootstrap Buttons */}
      <h5>Bootstrap Buttons</h5>
      <div className="d-flex flex-wrap gap-2 mb-4">
        {buttons.map((b) => (
          <button key={b} className={`btn btn-${b}`}>
            btn-{b}
          </button>
        ))}
      </div>

      {/* Bootstrap Inputs */}
      <h5>Bootstrap Inputs</h5>
      <div className="row g-3 mb-4">
        <div className="col-md-4">
          <input className="form-control" placeholder="Type here..." />
        </div>
        <div className="col-md-4">
          <select className="form-select">
            <option>Option 1</option>
            <option>Option 2</option>
          </select>
        </div>
        <div className="col-md-4 d-flex gap-3 align-items-center">
          <div className="form-check">
            <input
              className="form-check-input"
              type="checkbox"
              id="c1"
              defaultChecked
            />
            <label htmlFor="c1" className="form-check-label">
              Checkbox
            </label>
          </div>
          <div className="form-check">
            <input
              className="form-check-input"
              type="radio"
              name="r"
              id="r1"
              defaultChecked
            />
            <label htmlFor="r1" className="form-check-label">
              Radio
            </label>
          </div>
        </div>
      </div>

      {/* Alerts & Badges */}
      <h5>Bootstrap Alerts & Badges</h5>
      <div className="d-flex flex-wrap gap-2 mb-4">
        <div className="alert alert-primary mb-0">Primary Alert</div>
        <span className="badge bg-danger">Badge</span>
      </div>

      {/* Progress & Pagination */}
      <h5>Progress & Pagination</h5>
      <div className="d-flex flex-column gap-3 mb-4" style={{ maxWidth: 300 }}>
        <div className="progress">
          <div className="progress-bar" style={{ width: "75%" }}>
            75%
          </div>
        </div>
        <nav>
          <ul className="pagination mb-0">
            <li className="page-item active">
              <a className="page-link" href="#">
                1
              </a>
            </li>
            <li className="page-item">
              <a className="page-link" href="#">
                2
              </a>
            </li>
          </ul>
        </nav>
      </div>

      {/* MUI Components */}
      <h5>Material UI Components</h5>
      <Card className="p-3 mb-4">
        <CardContent>
          <Typography variant="h6" gutterBottom>
            MUI Demo ({accent})
          </Typography>
          <div className="d-flex flex-wrap gap-3 align-items-center">
            <MuiButton variant="contained">Primary</MuiButton>
            <MuiButton variant="outlined">Outlined</MuiButton>
            <TextField label="Text Field" variant="outlined" />
            <Switch defaultChecked />
            <Checkbox defaultChecked />
            <Radio defaultChecked />
            <Slider defaultValue={40} sx={{ width: 120 }} />
            <Chip label="Chip" color="primary" />
            <Alert severity="info">MUI Alert Example</Alert>
            <CircularProgress />
            <LinearProgress sx={{ width: 120 }} />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
