import {
  Box,
  IconButton,
  ListItemText,
  Paper,
  Typography
} from '@mui/material';
import { makeStyles } from '@mui/styles';
import _ from 'lodash';
import * as React from 'react';

import { useDispatch, useSelector } from 'react-redux';
import { useHistory, useLocation } from 'react-router-dom';
import {
  detailOrderBuyer,
  getBalance,
  patchOrderBuyer,
  paymentMethods
} from 'src/apis/socialMarketplace.api';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import DialogChangePayment from 'src/components/Dialog/DialogChangePayment';
import { buttonColor } from 'src/constants/styles';
import { handleNumber } from 'src/helpers/string';

const useStyles = makeStyles((theme: any) => ({
  rootDiv: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'start',
    alignItems: 'center',
    margin: '30px 8px',
    width: '100%',
    height: '100%'
  },
  wrapContainer: {
    width: '100%',
    maxWidth: '600px',
    display: 'flex',
    flexDirection: 'column',
    padding: '20px',
    backgroundColor: theme.palette.background.primary,
    borderRadius: '10px'
  },
  textTitle: {
    fontSize: '22px !important',
    margin: '0px 8px !important'
  },
  textPrice: {
    color: '#ee4d2d'
  },
  flexBetween: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '30px 0px 20px',
    borderBottom: '1px solid rgba(0,0,0,0.09)'
  },
  wrapButton: {
    display: 'flex',
    justifyContent: 'space-around',
    alignItems: 'center',
    padding: '30px 0px 20px'
  },
  wrapHeader: {
    display: 'flex',
    alignItems: 'center'
  },
  wrapPayment: {
    display: 'flex',
    alignItems: 'center'
  }
}));

const MarketplacePayment = props => {
  const classes = useStyles();
  const { listOrder, setListOrder } = props;

  // const paymentMethod = listOrder[0]?.shipping_method_id
  //   ? listOrder[0]?.shipping_method_id.toLowerCase()
  //   : null;

  const pageId = useSelector(
    (state: any) => state.productReducer.productOwner?.page_owner_id
  );
  const meInfo = useSelector((state: any) => state.meReducer.info);
  const dispatch = useDispatch();
  const history = useHistory();
  const [balance, setBalance] = React.useState<any>(null);
  const [isLoading, setIsLoading] = React.useState<any>(false);
  const [openChangePayment, setOpenChangePayment] =
    React.useState<boolean>(false);
  const [paymentMethod, setPaymentMethod] = React.useState<any>(
    listOrder[0]?.shipping_method_id
      ? listOrder[0]?.shipping_method_id.toLowerCase()
      : ''
  );
  const [isLoadingPayment, setIsLoadingPayment] =
    React.useState<boolean>(false);

  function useQuery() {
    const { search } = useLocation();

    return React.useMemo(() => new URLSearchParams(search), [search]);
  }

  let query = useQuery();

  let orderIds: any = query.get('order_ids')?.split(',');
  let orderId: any = query.get('order_ids');

  React.useEffect(() => {
    const order = listOrder?.find(el => el.id === orderId);
    if (order) {
      setPaymentMethod(
        order?.shipping_method_id ? order.shipping_method_id.toLowerCase() : ''
      );
    }
  }, [JSON.stringify(listOrder), orderId]);

  const getDetailOrder = async id => {
    let res = await detailOrderBuyer(id);
    if (res.status === 200) {
      setListOrder(_.uniqBy([res.data], 'id'));
    }
  };

  React.useEffect(() => {
    if (orderIds.length > 0) {
      orderIds.forEach(orderId => getDetailOrder(orderId));
    }
  }, [orderIds?.length]);

  // React.useEffect(() => {
  //   if (orderIds.length > 0) {
  //     getService();
  //   }
  // }, []);

  const getBalanceUser = async () => {
    let res = await getBalance();
    if (res.status === 200) {
      setBalance(() => res.data);
    }
  };

  const handlePaymentOrder = async (params: any, type) => {
    try {
      let res = await paymentMethods(params, type);
      if (res.status === 200) {
        setIsLoading(false);
        // window.open(
        //   res.data.payment_url,
        //   'Popup Window',
        //   'width=500,height=500'
        // );
        window.location.href = res.data.payment_url;
      }
    } catch (error) {
      setIsLoading(false);
    }
  };

  const handleClose = () => {
    if (!isLoadingPayment) {
      setOpenChangePayment(false);
      setPaymentMethod(
        listOrder[0]?.shipping_method_id
          ? listOrder[0]?.shipping_method_id.toLowerCase()
          : ''
      );
    }
  };

  const handleChangePayment = async () => {
    try {
      setIsLoadingPayment(true);
      const data = {
        shipping_method_id: paymentMethod ? paymentMethod.toUpperCase() : ''
      };

      const res = await patchOrderBuyer(listOrder[0].id, data);
      if (res.status === 200) {
        setListOrder([
          {
            ...listOrder[0],
            shipping_method_id: paymentMethod ? paymentMethod.toUpperCase() : ''
          }
        ]);
        setIsLoadingPayment(false);
        setOpenChangePayment(false);
      }
    } catch (error) {
    } finally {
      setIsLoadingPayment(false);
    }
  };

  React.useEffect(() => {
    if (meInfo?.id) {
      getBalanceUser();
    }
  }, []);

  return (
    <Box className={classes.rootDiv}>
      <Paper className={classes.wrapContainer}>
        <Box className={classes.wrapHeader}>
          <IconButton
            aria-label="back"
            onClick={() => history.push('/products/cart')}
          >
            <i
              className="fa-regular fa-arrow-left-long"
              style={{ fontSize: 22 }}
            ></i>
          </IconButton>
          <Typography className={classes.textTitle}>Thanh toán</Typography>
        </Box>
        <Box className={classes.flexBetween}>
          <Typography>Tổng thanh toán</Typography>
          <Typography className={classes.textPrice}>
            {`₫${handleNumber(
              listOrder?.reduce((total, current) => {
                return total + current?.order_total;
              }, 0)
            )}`}
          </Typography>
        </Box>
        <Box className={classes.flexBetween}>
          <ListItemText
            primary="Phương thức thanh toán"
            // secondary={`Số dư ₫${
            //   balance?.balance ? handleNumber(balance.balance) : 0
            // }`}
          />
          <Box className={classes.wrapPayment}>
            <Typography>{listOrder[0]?.shipping_method_id || ''}</Typography>
          </Box>
        </Box>
        <Box className={classes.wrapButton}>
          <ButtonInherit
            label="Đổi phương thức thanh toán"
            style={{ width: '45%' }}
            action={() => {
              setOpenChangePayment(true);
            }}
          />
          <ButtonInherit
            loading={isLoading}
            label="Thanh toán"
            color={buttonColor.newBackgroundColor}
            style={{ width: '45%' }}
            action={() => {
              setIsLoading(true);
              listOrder?.map(order =>
                handlePaymentOrder(
                  {
                    order_type: 'other',
                    order_id: order?.id
                  },
                  paymentMethod
                )
              );
            }}
          />
        </Box>
      </Paper>

      <DialogChangePayment
        openChangePayment={openChangePayment}
        paymentMethod={paymentMethod}
        setPaymentMethod={setPaymentMethod}
        handleClose={handleClose}
        isLoadingPayment={isLoadingPayment}
        handleChangePayment={handleChangePayment}
      />
    </Box>
  );
};

export default MarketplacePayment;
