import { ThemeProvider, createTheme, CssBaseline } from '@mui/material';
import UserRegistrationForm from './UserRegistrationForm';

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#1976d2',
    },
  },
});

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <UserRegistrationForm />
    </ThemeProvider>
  );
}

export default App;
