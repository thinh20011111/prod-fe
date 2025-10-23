import {
  Box,
  ListItemText,
  Step,
  StepConnector,
  stepConnectorClasses,
  StepIconProps,
  StepLabel,
  Stepper,
  styled,
  Theme
} from '@mui/material';
import { makeStyles } from '@mui/styles';
import React from 'react';
import { formatDateTime } from 'src/helpers/string';

interface OrderLogsUserProps {
  order: any;
}

const ColorlibConnector = styled(StepConnector)(({ theme }: any) => ({
  [`&.${stepConnectorClasses.alternativeLabel}`]: {
    top: 22
  },
  [`&.${stepConnectorClasses.active}`]: {
    [`& .${stepConnectorClasses.line}`]: {
      backgroundImage:
        'linear-gradient( 95deg,rgb(242,113,33) 0%,rgb(233,64,87) 50%,rgb(138,35,135) 100%)'
    }
  },
  [`&.${stepConnectorClasses.completed}`]: {
    [`& .${stepConnectorClasses.line}`]: {
      backgroundImage:
        'linear-gradient( 95deg,rgb(242,113,33) 0%,rgb(233,64,87) 50%,rgb(138,35,135) 100%)'
    }
  },
  [`& .${stepConnectorClasses.line}`]: {
    height: 3,
    border: 0,
    backgroundColor:
      theme.palette.mode === 'dark' ? theme.palette.grey[800] : '#eaeaf0',
    borderRadius: 1
  }
}));

const ColorlibStepIconRoot = styled('div')<{
  ownerState: { completed?: boolean; active?: boolean };
}>(({ theme, ownerState }: any) => ({
  backgroundColor:
    theme.palette.mode === 'dark' ? theme.palette.grey[700] : '#ccc',
  zIndex: 1,
  color: '#fff',
  width: 50,
  height: 50,
  display: 'flex',
  borderRadius: '50%',
  justifyContent: 'center',
  alignItems: 'center',
  ...(ownerState.active && {
    backgroundImage: 'linear-gradient( 136deg, #ee4d2d 0%, #7165E0 100%)',
    boxShadow: '0 4px 10px 0 rgba(0,0,0,.25)'
  }),
  ...(ownerState.completed && {
    backgroundImage: 'linear-gradient( 136deg, #ee4d2d 0%, #7165E0 100%)'
  })
}));

function ColorlibStepIcon(props: StepIconProps) {
  const { active, completed, className } = props;

  const icons: { [index: string]: React.ReactElement } = {
    1: <i className="fa-regular fa-clipboard-list-check"></i>,
    2: <i className="fa-regular fa-money-bills"></i>,
    3: <i className="fa-regular fa-truck"></i>,
    4: <i className="fa-regular fa-inbox-in"></i>,
    5: <i className="fa-regular fa-star"></i>
  };

  return (
    <ColorlibStepIconRoot
      ownerState={{ completed, active }}
      className={className}
    >
      {icons[String(props.icon)]}
    </ColorlibStepIconRoot>
  );
}

const useStyles = makeStyles((theme: Theme) => ({
  container: {
    width: '100%',
    overflow: 'auto',
    padding: '36px 0 10px',
    marginTop: '20px',
    background: theme.palette.background.primary,
    borderRadius: '8px'
  }
}));

export const OrderLogsUser: React.FC<OrderLogsUserProps> = ({ order }) => {
  const classes = useStyles();

  const steps = [
    <ListItemText
      primary="Đơn hàng đã đặt"
      secondary={formatDateTime(order.detailOrder?.created_at)}
    />,
    <ListItemText
      primary={
        order.detailOrder?.payment_time
          ? `Đơn hàng đã thanh toán (${formatDateTime(
              order.detailOrder?.payment_time
            )})`
          : 'Chờ thanh toán'
      }
      secondary={
        order.detailOrder?.payment_time
          ? formatDateTime(order.detailOrder?.payment_time)
          : ''
      }
    />,
    <ListItemText
      primary={
        order.detailOrder?.shipping_time ? 'Đã giao cho ĐVVC' : 'Vận chuyển'
      }
      secondary={
        order.detailOrder?.shipping_time
          ? formatDateTime(order.detailOrder?.shipping_time)
          : ''
      }
    />,
    <ListItemText
      primary={order.detailOrder?.delivered_time ? 'Đã giao' : 'Đang giao'}
      secondary={
        order.detailOrder?.delivered_time
          ? formatDateTime(order.detailOrder?.delivered_time)
          : ''
      }
    />,
    <ListItemText
      primary={
        order.detailOrder?.finish_time
          ? 'Đơn hàng đã hoàn thành'
          : 'Đơn hàng hoàn thành'
      }
      secondary={
        order.detailOrder?.finish_time
          ? formatDateTime(order.detailOrder?.finish_time)
          : ''
      }
    />
  ];

  const stepsCancelled = [
    <ListItemText
      primary="Đơn hàng đã đặt"
      secondary={formatDateTime(order.detailOrder?.created_at)}
    />,
    <ListItemText
      primary={'Đơn hàng đã hủy'}
      secondary={formatDateTime(order.detailOrder?.cancelled_time)}
    />
  ];

  const renderLibsConnector = step => {
    return step.map((label: any) => (
      <Step key={label}>
        <StepLabel StepIconComponent={ColorlibStepIcon}>{label}</StepLabel>
      </Step>
    ));
  };

  return (
    <Box className={classes.container}>
      <Stepper
        sx={{ minWidth: '880px !important' }}
        alternativeLabel
        activeStep={
          !order?.detailOrder?.cancelled_time
            ? order?.detailOrder?.finish_time
              ? 4
              : order?.detailOrder?.delivered_time
              ? 3
              : order?.detailOrder?.shipping_time
              ? 2
              : order?.detailOrder?.payment_time ||
                order?.detailOrder?.created_at
              ? 1
              : -1
            : 1
        }
        connector={<ColorlibConnector />}
      >
        {!order?.detailOrder?.cancelled_time
          ? renderLibsConnector(steps)
          : renderLibsConnector(stepsCancelled)}
      </Stepper>
    </Box>
  );
};
