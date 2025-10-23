import {
  Box,
  Grid,
  Paper,
  Skeleton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow
} from '@mui/material';
import { useTheme } from '@mui/styles';
import React from 'react';

export default function LoadingDetailPlaylist() {
  const theme: any = useTheme();

  return (
    <Box>
      <Grid container spacing={3}>
        <Grid item xs={12} lg={4}>
          <Grid container spacing={3}>
            <Grid item xs={12} sm={4} lg={12}>
              <Skeleton
                sx={{
                  width: '100%',
                  height: { lg: '300px', xs: '200px' },
                  objectFit: 'cover',
                  borderRadius: '8px'
                }}
                variant="rectangular"
                animation="wave"
              />
            </Grid>
            <Grid item xs={12} sm={8} lg={12}>
              <Skeleton animation="wave" />
              <Skeleton animation="wave" width={'60%'} />
              <Skeleton animation="wave" width={'40%'} />
            </Grid>
          </Grid>
        </Grid>
        <Grid item xs={12} lg={8}>
          <TableContainer
            component={Paper}
            sx={{
              backgroundColor: 'unset !important',
              boxShadow: 'none !important'
            }}
          >
            <Table aria-label="simple table">
              <TableHead>
                <TableRow>
                  <TableCell
                    sx={{
                      color:
                        theme.palette.mode === 'dark'
                          ? 'hsla(0,0%,100%,0.5)'
                          : 'rgba(0,0,0,0.6)'
                    }}
                  >
                    BÀI HÁT
                  </TableCell>
                  <TableCell
                    align="center"
                    sx={{
                      color:
                        theme.palette.mode === 'dark'
                          ? 'hsla(0,0%,100%,0.5)'
                          : 'rgba(0,0,0,0.6)'
                    }}
                  >
                    ALBUM
                  </TableCell>
                  <TableCell
                    align="right"
                    sx={{
                      color:
                        theme.palette.mode === 'dark'
                          ? 'hsla(0,0%,100%,0.5)'
                          : 'rgba(0,0,0,0.6)'
                    }}
                  >
                    THỜI GIAN
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody sx={{ background: 'linear-gradient()' }}>
                {Array.from(Array(9).keys()).map((el, index) => (
                  <TableRow hover key={index}>
                    <TableCell component="th" scope="row" sx={{ color: 'red' }}>
                      <Box
                        sx={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          width: '100%'
                        }}
                      >
                        <Box>
                          <Skeleton
                            variant="rectangular"
                            width={40}
                            height={40}
                          />
                        </Box>
                        <Box sx={{ width: 'calc(100% - 50px)' }}>
                          <Skeleton variant="text" sx={{ fontSize: '1rem' }} />
                          <Skeleton
                            variant="text"
                            width={'60%'}
                            sx={{ fontSize: '1rem' }}
                          />
                        </Box>
                      </Box>
                    </TableCell>
                    <TableCell sx={{ textAlign: 'right', direction: 'rtl' }}>
                      <Skeleton variant="text" />
                    </TableCell>
                    <TableCell sx={{ textAlign: 'right', direction: 'rtl' }}>
                      <Skeleton variant="text" width={'20%'} />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Grid>
      </Grid>
    </Box>
  );
}
