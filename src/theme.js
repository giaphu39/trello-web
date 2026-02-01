import { createTheme } from '@mui/material/styles'
import { red } from '@mui/material/colors'

// Create a theme instance.
const theme = createTheme({
  cssVariables: true,
  palette: {
    // viết thêm mode, default là light
    mode: 'dark',
    primary: {
      // main: '#556cd6'
      main: '#f8ee2f'
    },
    secondary: {
      main: '#19857b'
    },
    error: {
      main: red.A400,
    },
    // custom thêm mới dòng này, custom lại theme
    text:{
      secondary: '#f50505'
    }
  },
});

export default theme;