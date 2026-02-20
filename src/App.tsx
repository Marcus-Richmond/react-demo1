import { Box, Grid } from "@mui/material";
import ButtonLog from "./components/buttons/button log/buttonLog";

function App() {
  return (
    <Box>
      <Grid>
        <ButtonLog onClick={() => console.log("clicked")}>
          Log on Console
        </ButtonLog>
      </Grid>
    </Box>
  );
}

export default App;
