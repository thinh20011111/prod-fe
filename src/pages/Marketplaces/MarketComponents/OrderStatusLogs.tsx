import Check from '@mui/icons-material/Check';
import GroupAddIcon from '@mui/icons-material/GroupAdd';
import VideoLabelIcon from '@mui/icons-material/VideoLabel';
import { Box, Theme, Typography } from '@mui/material';
import Stack from '@mui/material/Stack';
import Step from '@mui/material/Step';
import StepConnector, {
  stepConnectorClasses
} from '@mui/material/StepConnector';
import { StepIconProps } from '@mui/material/StepIcon';
import StepLabel from '@mui/material/StepLabel';
import Stepper from '@mui/material/Stepper';
import { styled } from '@mui/material/styles';
import { makeStyles, useTheme } from '@mui/styles';
import moment from 'moment';
import * as React from 'react';
import { useSelector } from 'react-redux';
import { useRouteMatch } from 'react-router-dom';
import {
  adminOrderStatusLogsApi,
  buyerOrderStatusLogApi,
  shopOrderStatusLogsApi
} from 'src/apis/socialMarketplace.api';
import { buttonColor } from 'src/constants/styles';

// const QontoConnector = styled(StepConnector)(({ theme }) => ({
//   [`&.${stepConnectorClasses.alternativeLabel}`]: {
//     top: 10,
//     left: 'calc(-50% + 16px)',
//     right: 'calc(50% + 16px)'
//   },
//   [`&.${stepConnectorClasses.active}`]: {
//     [`& .${stepConnectorClasses.line}`]: {
//       borderColor: '#784af4'
//     }
//   },
//   [`&.${stepConnectorClasses.completed}`]: {
//     [`& .${stepConnectorClasses.line}`]: {
//       borderColor: '#784af4'
//     }
//   },
//   [`& .${stepConnectorClasses.line}`]: {
//     borderColor:
//       theme.palette.mode === 'dark' ? theme.palette.grey[800] : '#eaeaf0',
//     borderTopWidth: 3,
//     borderRadius: 1
//   }
// }));

// const QontoStepIconRoot = styled('div')<{ ownerState: { active?: boolean } }>(
//   ({ theme, ownerState }) => ({
//     color: theme.palette.mode === 'dark' ? theme.palette.grey[700] : '#eaeaf0',
//     display: 'flex',
//     height: 22,
//     alignItems: 'center',
//     ...(ownerState.active && {
//       color: '#784af4'
//     }),
//     '& .QontoStepIcon-completedIcon': {
//       color: '#784af4',
//       zIndex: 1,
//       fontSize: 18
//     },
//     '& .QontoStepIcon-circle': {
//       width: 8,
//       height: 8,
//       borderRadius: '50%',
//       backgroundColor: 'currentColor'
//     }
//   })
// );

// function QontoStepIcon(props: StepIconProps) {
//   const { active, completed, className } = props;

//   return (
//     <QontoStepIconRoot ownerState={{ active }} className={className}>
//       {completed ? (
//         <Check className="QontoStepIcon-completedIcon" />
//       ) : (
//         <div className="QontoStepIcon-circle" />
//       )}
//     </QontoStepIconRoot>
//   );
// }

const ColorlibConnector = styled(StepConnector)(({ theme }) => ({
  [`&.${stepConnectorClasses.root}`]: {
    marginLeft: 17
  },
  [`&.${stepConnectorClasses.alternativeLabel}`]: {
    top: 22
  },
  [`&.${stepConnectorClasses.active}`]: {
    [`& .${stepConnectorClasses.line}`]: {
      // backgroundImage:
      //   'linear-gradient( 95deg,rgb(242,113,33) 0%,rgb(233,64,87) 50%,rgb(138,35,135) 100%)',
      backgroundColor: buttonColor.backgroundColor
    }
  },
  [`&.${stepConnectorClasses.completed}`]: {
    [`& .${stepConnectorClasses.line}`]: {
      // backgroundImage:
      //   'linear-gradient( 95deg,rgb(242,113,33) 0%,rgb(233,64,87) 50%,rgb(138,35,135) 100%)',
      backgroundColor: buttonColor.backgroundColor
    }
  },
  [`& .${stepConnectorClasses.line}`]: {
    minHeight: 20,
    width: 4,
    border: 0,
    backgroundColor:
      theme.palette.mode === 'dark' ? theme.palette.grey[800] : '#eaeaf0',
    borderRadius: 1
  }
}));

const ColorlibStepIconRoot = styled('div')<{
  ownerState: { completed?: boolean; active?: boolean };
}>(({ theme, ownerState }) => ({
  backgroundColor:
    theme.palette.mode === 'dark' ? theme.palette.grey[700] : '#ccc',
  zIndex: 1,
  color: '#fff',
  width: 40,
  height: 40,
  display: 'flex',
  borderRadius: '50%',
  justifyContent: 'center',
  alignItems: 'center',
  ...(ownerState.active && {
    // backgroundImage:
    //   'linear-gradient( 136deg, rgb(242,113,33) 0%, rgb(233,64,87) 50%, rgb(138,35,135) 100%)',
    // boxShadow: '0 4px 10px 0 rgba(0,0,0,.25)',
    backgroundColor: buttonColor.backgroundColor
  }),
  ...(ownerState.completed && {
    // backgroundImage:
    //   'linear-gradient( 136deg, rgb(242,113,33) 0%, rgb(233,64,87) 50%, rgb(138,35,135) 100%)',
    backgroundColor: buttonColor.backgroundColor
  })
}));

function ColorlibStepIcon(props: StepIconProps) {
  const { active, completed, className, icon } = props;

  const icons: { [index: string]: React.ReactElement } = {
    1: <i className="fa-regular fa-cart-shopping-fast"></i>,
    2: <GroupAddIcon />,
    3: <VideoLabelIcon />
  };

  return (
    <ColorlibStepIconRoot
      ownerState={{ completed, active }}
      className={className}
    >
      {/* {icons[String(props.icon)]} */}
      {icon}
    </ColorlibStepIconRoot>
  );
}

const useStyles = makeStyles((theme: Theme) => ({
  rootOrderStatusLogs: {
    width: '100%',
    padding: '10px',
    borderRadius: '4px'
    // backgroundColor: theme.palette.background.secondary
  }
}));

interface OrderStatusLogsProps {
  order: any;
  idBuyerAccount?: number | string;
  styleRootOrder?: any;
}

const OrderStatusLogs: React.FC<OrderStatusLogsProps> = ({
  order,
  idBuyerAccount,
  styleRootOrder
}) => {
  const classes = useStyles();
  const match: any = useRouteMatch();
  const theme: any = useTheme();

  const meInfo = useSelector((state: any) => state?.meReducer?.info) || {};

  const productOwner = useSelector(
    (state: any) => state.productReducer.productOwner
  );
  const isBuyerUser =
    (match.params?.key === 'return_for_refund' &&
      meInfo?.id === idBuyerAccount) ||
    match?.path.includes('/order');

  const textRefundType =
    order?.refund_type === 'refund' ? 'hoàn tiền' : 'trả hàng và hoàn tiền';

  const [stepsOrder, setStepsOrder] = React.useState([]);

  const handleTextStatusLogReturn = refundRequestStatus => {
    switch (refundRequestStatus) {
      // case 'shipping_to_seller':
      //   return {
      //     title: 'Đang giao cho người bán',
      //     icon: ''
      //   };
      // case 'delivered_to_seller':
      //   return {
      //     title: 'Đã trả cho người bán',
      //     icon: ''
      //   };
      // case 'storage':
      //   return {
      //     title: 'Lưu kho',
      //     icon: ''
      //   };
      // case 'emso_processing':
      //   return {
      //     title: 'Emso đang xử lý yêu cầu',
      //     icon: ''
      //   };
      // case 'request_success':
      //   return {
      //     title: `EMSO đã chấp nhận yêu cầu ${textRefundType} của ${
      //       isBuyerUser ? 'bạn' : 'người mua'
      //     }`,
      //     icon: ''
      //   };
      // case 'request_false':
      //   return {
      //     title: `EMSO đã từ chối yêu cầu ${textRefundType} của ${
      //       isBuyerUser ? 'bạn' : 'người mua'
      //     }`,
      //     icon: ''
      //   };
      // case 'shop_processing':
      //     return {
      //       title: 'Shop đang xử lý',
      //       icon: ''
      //     };

      case 'shop_waiting':
        return {
          title: `Shop đang xem xét yêu cầu ${textRefundType}`,
          icon: ''
        };
      case 'buyer_cancel':
        return {
          title: `${
            isBuyerUser ? 'Bạn' : 'Người mua'
          } đã huỷ yêu cầu ${textRefundType}`,
          icon: ''
        };
      case 'shop_approval':
        return {
          title: `Chờ người mua trả hàng`,
          icon: ''
        };
      case 'shop_rejected':
        return {
          title: `Shop không đồng ý yêu cầu ${textRefundType}`,
          icon: ''
        };
      case 'second_shop_approval':
        return {
          title: `Shop đã hoàn tiền cho người mua`,
          icon: ''
        };
      case 'second_shop_rejected':
        return {
          title: `Shop đã nhận hàng và từ chối yêu cầu ${textRefundType}`,
          icon: ''
        };
      case 'buyer_approval':
        return {
          title: `${isBuyerUser ? 'Bạn' : 'Người mua'} đã chấp nhận việc ${
            !isBuyerUser ? 'Bạn' : 'Người mua'
          } từ chối yêu cầu ${textRefundType}`,
          icon: ''
        };
      case 'buyer_rejected':
        return {
          title: `${
            isBuyerUser ? 'Bạn' : 'Người mua'
          } đã từ chối khiếu nại của ${
            !isBuyerUser ? 'Bạn' : 'Người mua'
          }. Đơn hàng đang được EMSO xử lý`,
          icon: ''
        };
      case 'emso_rejected':
        return {
          title: `EMSO đã từ chối hoàn tiền cho người mua`,
          icon: ''
        };

      case 'emso_approved':
        return {
          title: `EMSO đã đồng ý hoàn tiền cho người mua`,
          icon: ''
        };

      case 'received_product_refund':
        return {
          title: 'Shop đã nhận được sản phẩm hoàn trả',
          icon: ''
        };

      default:
        return {
          title: 'Chưa có trạng thái (cần bổ sung)',
          icon: ''
        };
    }
  };

  const renderMetaStatusLog = log => {
    switch (log?.status) {
      case 'pending':
        return {
          title: 'Đặt hàng thành công',
          icon: <i className="fa-regular fa-user-check"></i>
        };
      case 'order_confirmed':
        return {
          title: 'Shop đã xác nhận đơn hàng',
          icon: <i className="fa-regular fa-cart-circle-check"></i>
        };
      case 'wait_shipping_units':
        return {
          title: 'Đang đợi Shipper đến lấy hàng',
          icon: <i className="fa-regular fa-truck-clock"></i>
        };
      case 'shipping_units_picked_up':
        return {
          title: 'Ship đã đến lấy hàng',
          icon: <i className="fa-regular fa-truck"></i>
        };
      case 'shipping':
        return {
          title: 'Đang giao hàng',
          icon: <i className="fa-regular fa-truck-fast"></i>
        };
      case 'delivered':
        return {
          title: 'Đã giao hàng',
          icon: <i className="fa-sharp fa-regular fa-house-circle-check"></i>
        };
      case 'finish':
        return {
          title: 'Đơn hàng đã hoàn thành',
          icon: <i className="fa-regular fa-box-check"></i>
        };
      case 'cancelled':
        return {
          title: 'Đơn hàng đã bị huỷ',
          icon: <i className="fa-regular fa-cart-circle-xmark"></i>
        };
      case 'return':
        return {
          title: handleTextStatusLogReturn(log?.refund_request_status)?.title,
          icon: <i className="fa-regular fa-comment-dollar"></i>
        };
      case 'delivery_failed':
        return {
          title: 'Giao hàng thất bại',
          icon: <i className="fa-regular fa-road-circle-exclamation"></i>
        };
      default:
        return {
          title: 'Chưa có trạng thái (cần bổ sung)',
          icon: ''
        };
    }
  };

  const getOrderStatusLogs = async () => {
    try {
      let res;

      if (isBuyerUser) {
        res = await buyerOrderStatusLogApi(order?.id);
      } else if (meInfo?.admin) {
        res = await adminOrderStatusLogsApi(order?.id, { order_id: order?.id });
      } else {
        res = await shopOrderStatusLogsApi(order?.page?.id, order?.id);
      }

      if (res.status === 200) {
        const newStatusLogs = res.data?.reverse().map(log => ({
          title: renderMetaStatusLog(log)?.title,
          icon: renderMetaStatusLog(log)?.icon,
          date: moment(log?.created_at).format('HH:mm DD-MM-yyyy')
        }));

        setStepsOrder(newStatusLogs);
      }
    } catch (error) {
      console.log('🚀 - error:', error);
    }
  };

  React.useEffect(() => {
    if (order?.id) {
      getOrderStatusLogs();
    }
  }, [order]);

  return (
    <Box className={classes.rootOrderStatusLogs} sx={{ ...styleRootOrder }}>
      <Stepper
        sx={{ flexDirection: 'column-reverse' }}
        activeStep={stepsOrder?.length}
        orientation="vertical"
        connector={<ColorlibConnector />}
      >
        {stepsOrder.map((step: any) => (
          <Step key={step?.title}>
            <StepLabel
              sx={{ padding: '4px 0' }}
              StepIconComponent={ColorlibStepIcon}
              StepIconProps={{ icon: step?.icon }}
            >
              <Stack>
                <Typography>{step?.title}</Typography>
                <Typography
                  fontSize={14}
                  fontWeight={500}
                  fontStyle="italic"
                  color={theme.palette.text.secondary}
                >
                  {step?.date}
                </Typography>
              </Stack>
            </StepLabel>
          </Step>
        ))}
      </Stepper>
    </Box>
  );
};

export default OrderStatusLogs;
