import { Box, Grid, Paper } from "@mui/material";

// material UI default breakpoints
// xs, extra-small: 0px
// sm, small: 600px
// md, medium: 900px
// lg, large: 1200px
// xl, extra-large: 1536px

function App() {
  return (
    <Grid container spacing={2}>
      <Grid size={12} bgcolor={"gray"}>
        <p>NavBar</p>
      </Grid>
      <Grid
        size={{ xs: 0, sm: 4 }}
        display={{ xs: "none", sm: "block" }}
        bgcolor={"tan"}
      >
        <p>Aside</p>
      </Grid>
      <Grid size={{ xs: 12, sm: 8 }} bgcolor={"lightblue"}>
        <p>Main</p>
      </Grid>
    </Grid>
  );
}

export default App;
