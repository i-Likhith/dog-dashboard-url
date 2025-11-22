import React, { useState } from 'react';
import { AppBar, Toolbar, Typography, Button, Dialog, DialogTitle, DialogContent, DialogContentText, DialogActions } from '@mui/material';

const Header = () => {
  const [open, setOpen] = useState(false);

  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  return (
    <>
      <AppBar position="static" sx={{ flexShrink: 0 }}>
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            Doggy Dashboard
          </Typography>
          <Button color="inherit" onClick={handleOpen}>README</Button>
        </Toolbar>
      </AppBar>

      <Dialog open={open} onClose={handleClose}>
        <DialogTitle>About This Project</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Welcome to the Doggy Dashboard!
            <br /><br />
            <strong>Project Structure:</strong> This app uses React, TypeScript, Redux Toolkit, and Material-UI.
            <br /><br />
            <strong>How to Use:</strong> Use the filters to search for dogs by name, breed, or temperament. Click on any dog card to see more details.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Close</Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default Header;
