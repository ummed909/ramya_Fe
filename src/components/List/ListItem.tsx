import React from "react";
import { ListItem, FormControlLabel, Checkbox } from "@mui/material";
import { IListItem } from "./Types";

interface ListItemProps {
  item: IListItem;
  onCheckboxChange: (id: string) => void;
}

const ListItemComponent: React.FC<ListItemProps> = ({ item, onCheckboxChange }) => {
  return (
    <ListItem>
      <FormControlLabel
        control={
          <Checkbox
            checked={item.checked || false}
            onChange={() => onCheckboxChange(item.id)}
          />
        }
        label={item.name}
        sx={{ display: "flex", alignItems: "center" }}
      />
    </ListItem>
  );
};

export default ListItemComponent;
