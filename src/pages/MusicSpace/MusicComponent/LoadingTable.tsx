import {
  Box,
  Paper,
  Skeleton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableRow
} from '@mui/material';
import { useTheme } from '@mui/styles';
import React from 'react';

export default function LoadingTable({ number }) {
  const theme = useTheme();

  return (
    <TableContainer
      component={Paper}
      sx={{
        backgroundColor: 'unset !important',
        boxShadow: 'none !important'
      }}
    >
      <Table aria-label="simple table">
        <TableBody sx={{ background: 'linear-gradient()' }}>
          {Array.from(Array(number).keys()).map((el: any, index: any) => (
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
                    <Skeleton variant="rectangular" width={40} height={40} />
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
  );
}
