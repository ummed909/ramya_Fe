import React from "react";
import List from "./components/List/List";
import { SocketProvider } from "./context/SocketContext";
import { Container, Box } from "@mui/material";

const App: React.FC = () => {
  return (
    <SocketProvider>
      <Box sx={{ flexGrow: 1 }}>
        <Container sx={{ mt: 4 }}>
          <List />
        </Container>
      </Box>
    </SocketProvider>
  );
};

export default App;
