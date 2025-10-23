import * as React from 'react';
import Button from '@mui/material/Button';
import { styled } from '@mui/material/styles';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import IconButton from '@mui/material/IconButton';
import CloseIcon from '@mui/icons-material/Close';
import Typography from '@mui/material/Typography';
import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow
} from '@mui/material';

const BootstrapDialog = styled(Dialog)(({ theme }) => ({
  '& .MuiDialogContent-root': {
    padding: theme.spacing(2),
    paddingBottom: '100px'
  },
  '& .MuiDialogActions-root': {
    padding: theme.spacing(1)
  }
}));

export default function DialogSizeConversionTable(props) {
  const { setOpen, open, productInfo } = props;

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const headerTitleOfTable =
    productInfo?.size_chart?.size_chart_informations[0].informations.map(
      item => ({
        id: item.id,
        title: item.title,
        measurements_unit: productInfo?.size_chart.measurements_unit
      })
    );

  const handleDisplayUnit = item => {
    return !item.title.includes('Size') ? `(${item.measurements_unit})` : '';
  };

  return (
    <div>
      <BootstrapDialog
        onClose={handleClose}
        aria-labelledby="customized-dialog-title"
        open={open}
        maxWidth="md"
      >
        <DialogTitle sx={{ m: 0, p: 2 }} id="customized-dialog-title">
          Bảng Quy Đổi Kích Cỡ
        </DialogTitle>
        <IconButton
          aria-label="close"
          onClick={handleClose}
          sx={{
            position: 'absolute',
            right: 8,
            top: 8,
            color: theme => theme.palette.grey[500]
          }}
        >
          <CloseIcon />
        </IconButton>
        <DialogContent dividers>
          <Typography gutterBottom>Bảng quy đổi kích cỡ</Typography>
          <Typography mb={2} color="#999">
            Thông số trong Bảng quy đổi kích cỡ này được Người bán cung cấp và
            có thể sẽ chênh lệch 1-2 cm so với thực tế.
          </Typography>

          <TableContainer component={Paper} sx={{ border: '1px solid #ccc' }}>
            <Table
              sx={{ minWidth: 750 }}
              aria-label="simple table"
              stickyHeader
            >
              <TableHead>
                <TableRow>
                  {headerTitleOfTable.length > 0 &&
                    headerTitleOfTable.map((item, idx) => (
                      <TableCell
                        align="center"
                        key={item.id}
                        sx={{ borderLeft: idx !== 0 ? '1px solid #ccc' : '' }}
                      >
                        {item.title} {handleDisplayUnit(item)}
                      </TableCell>
                    ))}
                </TableRow>
              </TableHead>
              <TableBody>
                {productInfo?.size_chart.size_chart_informations.map(item => (
                  <TableRow key={item.line}>
                    {item.informations.map((item, idx) => (
                      <TableCell
                        sx={{
                          borderLeft: idx !== 0 ? '1px solid #ccc' : '',
                          borderTop: '1px solid #ccc'
                        }}
                        align="center"
                        key={item.id}
                      >
                        {item.value}
                      </TableCell>
                    ))}
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </DialogContent>
      </BootstrapDialog>
    </div>
  );
}
