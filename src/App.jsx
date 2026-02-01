import Button from '@mui/material/Button'
import AccessAlarmIcon from '@mui/icons-material/AccessAlarm';
import ThreeDRotation from '@mui/icons-material/ThreeDRotation';


function App() {
  return (
    <>
    <div className=""> Trello Web</div>
    {/* mặc định button là kiểu roboto nên ta cũng chỉnh text thường kiểu roboto luôn */}
      <Button variant="text">Text</Button> 
      <Button variant="contained">Contained</Button>
      <Button variant="outlined">Outlined</Button>
    
    <AccessAlarmIcon></AccessAlarmIcon>
    <ThreeDRotation></ThreeDRotation>
    </>
  )
}

export default App
