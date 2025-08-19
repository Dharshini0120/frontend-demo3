/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import React, { useEffect, useState } from "react";
import {
  AppBar,
  Avatar,
  Box,
  Button,
  CssBaseline,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Divider,
  IconButton,
  InputBase,
  Menu,
  MenuItem,
  Toolbar,
  Typography,
  useTheme,
} from "@mui/material";
import { alpha } from "@mui/material/styles";
import MenuIcon from "@mui/icons-material/Menu";
import SearchIcon from "@mui/icons-material/Search";
import { NotificationsNoneOutlined, MoreVert, Logout } from "@mui/icons-material";
import { useMutation } from "@apollo/client";
import { LOGOUT_MUTATION } from "../../graphql/mutations/auth";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { LogoutResponse } from '../../../../shared-types/src/auth/auth.types';
import { ArrowRightFromLine } from 'lucide-react';
import { useSelector } from "react-redux";

const drawerWidth = 300;

interface DashboardHeaderProps {
  open: boolean;
  onToggle?: (open: boolean) => void;
}

export default function DashboardHeader({ open, onToggle }: DashboardHeaderProps) {
  const theme = useTheme();
  const [openDialog, setOpenDialog] = useState(false)
  const [logoutMutation, { loading }] = useMutation<{ logout: LogoutResponse }>(LOGOUT_MUTATION);
  const router = useRouter();
  const authSlice = useSelector((state: any) => state.auth?.user)

  const handleLogout = async () => {
    try {
      const res = await logoutMutation();
      const result = res.data?.logout;

      if (result?.status !== "success") {
        toast.error(result?.message || "Logout failed");
        return;
      }

      toast.success(result?.message || "Logged out successfully");

      if (typeof window !== 'undefined') {
        // localStorage.clear();
        sessionStorage.clear();
      }

      // Redirect to home/login
      router.push("/");
    } catch (err: any) {
      console.error("Logout error:", err);
      toast.error("An error occurred while logging out.");
    } finally {
      setOpenDialog(false);
    }
  }


  // GraphQL Logout Mutation with type safety





  const handleDrawerOpen = () => {
    onToggle?.(true);
  };


  return (
    <>
      <CssBaseline />
      <AppBar
        position="fixed"
        sx={{
          zIndex: theme.zIndex.drawer + 1,
          transition: theme.transitions.create(["width", "margin"], {
            easing: theme.transitions.easing.sharp,
            duration: theme.transitions.duration.leavingScreen,
          }),
          ...(open && {
            marginLeft: drawerWidth,
            width: `calc(100% - ${drawerWidth}px)`,
            transition: theme.transitions.create(["width", "margin"], {
              easing: theme.transitions.easing.sharp,
              duration: theme.transitions.duration.enteringScreen,
            }),
          }),
          borderBottom: "1px solid #e4e5e7",
          boxShadow: "none",
        }}
      >
        <Toolbar style={{ backgroundColor: "#fff", color: "#000" }}>
          <IconButton
            color="inherit"
            aria-label="open drawer"
            onClick={handleDrawerOpen}
            edge="start"
            sx={{
              marginRight: 2,
              ...(open && { display: "none" }),
              border: '1px solid #e4e5e7',
              borderRadius: '8px'
            }}
          >
            <ArrowRightFromLine size={16} />
          </IconButton>
          <Box
            sx={{
              position: "relative",
              borderRadius: 2,
              backgroundColor: alpha(theme.palette.common.black, 0.0),
              "&:hover": {
                backgroundColor: alpha(theme.palette.common.black, 0.1),
              },
              marginRight: theme.spacing(2),
              marginLeft: 0,
              width: "100%",
              [theme.breakpoints.up("sm")]: {
                marginLeft: theme.spacing(1),
                width: "auto",
              },
              border: `1px solid ${alpha(theme.palette.common.black, 0.12)}`,
            }}
          >
            <Box
              sx={{
                padding: theme.spacing(0, 2),
                height: "100%",
                position: "absolute",
                pointerEvents: "none",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <SearchIcon />
            </Box>
            <InputBase
              placeholder="Search…"
              sx={{
                color: "inherit",
                "& .MuiInputBase-input": {
                  padding: theme.spacing(1, 1, 1, 0),
                  paddingLeft: `calc(1em + ${theme.spacing(4)})`,
                  transition: theme.transitions.create("width"),
                  width: "100%",
                  [theme.breakpoints.up("md")]: {
                    width: "30ch",
                  },
                },
              }}
            />
          </Box>
          <Box sx={{ flexGrow: 1 }} />
          <IconButton color="inherit" sx={{ marginLeft: 2 }}>
            <NotificationsNoneOutlined sx={{ fontSize: 28 }} />
          </IconButton>
          <Divider orientation="vertical" flexItem sx={{ mx: 2, height: 40, alignSelf: 'center' }} />
          <IconButton color="inherit" sx={{ marginLeft: 2, width: 40, height: 40 }}>
            <Avatar
              alt="Profile Picture"
              sx={{ width: 45, height: 45, borderRadius: "8px", backgroundColor: '#408bff', color: '#fff', fontWeight: 600 }}
              variant="square"
            >
              {authSlice?.fullName ? authSlice.fullName.charAt(0).toUpperCase() : 'A'}
            </Avatar>
          </IconButton>
          <Box sx={{ marginLeft: 2, paddingRight: 2, display: "flex", flexDirection: "column" }} onClick={() => router.push('/setting')}>
            <Typography variant="body1" sx={{ fontWeight: 600 }} style={{ textTransform: 'capitalize' }}>
              {authSlice?.fullName}
            </Typography>
            <Typography variant="caption" style={{ textTransform: 'capitalize' }}>
              {authSlice?.role}
            </Typography>
          </Box>
          <IconButton onClick={() => setOpenDialog(true)} sx={{ marginLeft: 1, border: '1px solid #e4e5e7', borderRadius: '8px' }}>
            <Logout sx={{ fontSize: 16 }} />
          </IconButton>
          {/* <Menu
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            onClose={handleMenuClose}
            anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
            transformOrigin={{ vertical: "top", horizontal: "right" }}
          >
            <MenuItem onClick={handleLogout} disabled={logoutLoading}>
              <Logout sx={{ marginRight: 1, fontSize: 20 }} />
              {logoutLoading ? "Logging out..." : "Log Out"}
            </MenuItem>
          </Menu> */}
        </Toolbar>
      </AppBar>
      <Dialog
        open={openDialog}
        onClose={() => setOpenDialog(false)}
        PaperProps={{
          sx: {
            backgroundColor: theme.palette.background.paper,
            color: theme.palette.text.primary,
            borderRadius: 2,
            minWidth: 400
          }
        }}
      >
        <DialogTitle sx={{ color: theme.palette.text.primary, fontWeight: 600 }}>
          Confirm Logout
        </DialogTitle>
        <DialogContent sx={{ color: theme.palette.text.primary, paddingY: 3 }}>
          Are you sure you want to logout?
        </DialogContent>
        <DialogActions sx={{ justifyContent: 'center', paddingY: 2 }}>
          <Button
            onClick={() => setOpenDialog(false)}
            sx={{ mr: 1 }}
            variant="outlined"
          >
            Cancel
          </Button>
          <Button variant="contained" color="error" onClick={handleLogout}>Logout</Button>
        </DialogActions>
      </Dialog>

    </>
  );
}
