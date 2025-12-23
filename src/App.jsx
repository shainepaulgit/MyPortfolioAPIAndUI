import { Routes, Route } from "react-router-dom";
import { ThemeProvider as MuiThemeProvider, CssBaseline } from "@mui/material";
import { ThemeProvider, useThemeContext } from "./context/ThemeContext";
import SamplePage from "./pages/welcome/SamplePage";
import HomePage from "./pages/app/HomePage";

function ThemedApp() {
  const { muiTheme } = useThemeContext();
  return (
    <MuiThemeProvider theme={muiTheme}>
      <CssBaseline />
      <Routes>
        <Route path="/sample" element={<SamplePage />}/>
        <Route index element={<HomePage />}/>
      </Routes>
    </MuiThemeProvider>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <ThemedApp />
    </ThemeProvider>
  );
}
