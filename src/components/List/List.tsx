import React, { useEffect, useMemo, useState } from "react";
import AddIcon from "@mui/icons-material/Add";
import {
  Paper,
  Typography,
  Divider,
  TextField,
  IconButton,
  InputAdornment,
  AppBar,
  Toolbar,
  Box,
  Container,
  List,
} from "@mui/material";

import { IListItem } from "./Types";
import ListItemComponent from "./ListItem";
import { useSocket } from "../../context/SocketContext";

const CustomList: React.FC = () => {
  const { socket, isConnected } = useSocket();
  const [listItems, setListItems] = useState<IListItem[]>([]);
  const [newItemName, setNewItemName] = useState("");

  // Register socket listeners
  useEffect(() => {
    if (!socket) return;

    const onInit = (items: IListItem[]) => {
      setListItems(items);
    };
    const onUpdate = (items: IListItem[]) => {
      setListItems(items);
    };

    socket.on("list:init", onInit);
    socket.on("list:update", onUpdate);

    return () => {
      socket.off("list:init", onInit);
      socket.off("list:update", onUpdate);
    };
  }, [socket]);

  const addItem = () => {
    const trimmed = newItemName.trim();
    if (!trimmed || !socket) return;
    socket.emit("list:add", trimmed);
    setNewItemName("");
  };

  const handleCheckboxChange = (id: string) => {
    if (!socket) return;
    socket.emit("list:toggle", id);
  };

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Paper
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "stretch",
          justifyContent: "flex-start",
          borderRadius: 4,
          boxShadow: 3,
        }}
      >
        <AppBar position="static" sx={{ borderRadius: "12px 12px 0 0" }}>
          <Toolbar sx={{ padding: "0", minHeight: "56px" }}>
            <Typography variant="h6">List</Typography>
          </Toolbar>
        </AppBar>

        <Container sx={{ padding: 2 }}>
          <TextField
            label="Item Name"
            variant="outlined"
            value={newItemName}
            onChange={(e) => setNewItemName(e.target.value)}
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    onClick={addItem}
                    disabled={!newItemName.trim()}
                    color="primary"
                  >
                    <AddIcon />
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />

          <List sx={{ height: "300px", overflow: "auto" }}>
            {listItems.map((item) => (
              <React.Fragment key={item.id}>
                <ListItemComponent
                  item={item}
                  onCheckboxChange={handleCheckboxChange}
                />
                <Divider />
              </React.Fragment>
            ))}
          </List>
        </Container>
      </Paper>
    </Box>
  );
};

export default CustomList;
