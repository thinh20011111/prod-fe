import { Typography } from '@mui/material';
import { createStyles, makeStyles } from '@mui/styles';
import React from 'react';
import { useHistory, useRouteMatch } from 'react-router-dom';
import ListButton from 'src/components/List/ListButton';
import { PATHS } from 'src/constants/paths';

const useStyles = makeStyles((theme: any) =>
  createStyles({
    root: {
      width: '360px',
      height: '100%',
      backgroundColor: theme.palette.background.primary,
      position: 'fixed',
      boxShadow: '1px 0px 5px 0.4px rgb(0 0 0 / 10%)'
    },
    title: {
      margin: '20px 14px 8px 10px !important',
      fontSize: '24px !important'
    }
  })
);

const PaymentLeft = (props: any) => {
  const classes = useStyles();
  const history = useHistory();
  const match: any = useRouteMatch();
  const [selectedIndex, setSelectedIndex] = React.useState<any>('home');

  const listMenuOptions = [
    {
      id: 'payment',
      title: 'Trang chủ',
      styleTitle: { fontWeight: 600 },
      icon: <i className="fa-sharp fa-solid fa-house-chimney"></i>,
      action: () => {
        history.push(PATHS.PAYMENT);
      },
      style: {
        height: 36,
        width: 36,
        fontSize: 18,
        marginRight: '0px'
      },
      position: 'top'
    },
    {
      id: 'payment_history',
      title: 'Yêu cầu thanh toán',
      styleTitle: { fontWeight: 600 },
      styleButton: { marginTop: '2px' },
      icon: <i className="fa-solid fa-buildings"></i>,
      action: () => {
        history.push(PATHS.PAYMENT_HISTORY);
      },
      style: {
        height: 36,
        width: 36,
        fontSize: 18,
        marginRight: '0px'
      },
      position: 'top'
    },

    {
      id: 'refund_payment',
      title: 'Yêu cầu hoàn tiền',
      styleTitle: { fontWeight: 600 },
      styleButton: { marginTop: '2px' },
      icon: <i className="fa-solid fa-users-gear"></i>,
      action: () => {
        history.push(PATHS.REFUND_PAYMENTS);
      },
      style: {
        height: 36,
        width: 36,
        fontSize: 18,
        marginRight: '0px'
      },
      position: 'top'
    },
    {
      id: 'payment_coin',
      title: 'Nạp E-XU',
      styleTitle: { fontWeight: 600 },
      styleButton: { marginTop: '2px' },
      icon: <i className="fa-solid fa-file-invoice-dollar"></i>,
      action: () => {
        history.push(PATHS.PAYMENT_COIN);
      },
      style: {
        height: 36,
        width: 36,
        fontSize: 18,
        marginRight: '0px'
      },
      position: 'top'
    },
    {
      id: 'account_bank',
      title: 'Tài khoản ngân hàng',
      styleTitle: { fontWeight: 600 },
      styleButton: { marginTop: '2px' },
      icon: <i className="fa-solid fa-building-columns"></i>,
      action: () => {
        history.push(PATHS.PAYMENT_BANK);
      },
      style: {
        height: 36,
        width: 36,
        fontSize: 18,
        marginRight: '0px'
      },
      position: 'top'
    },
    {
      id: 'payment_terms',
      title: 'Điều khoản & quyền riêng tư',
      styleTitle: { fontWeight: 600 },
      styleButton: { marginTop: '2px' },
      icon: <i className="fa-solid fa-users-gear"></i>,
      action: () => {
        history.push('/help');
      },
      style: {
        height: 36,
        width: 36,
        fontSize: 18,
        marginRight: '0px'
      },
      position: 'top'
    }
  ];

  React.useEffect(() => {
    switch (match.path) {
      case PATHS.PAYMENT:
        setSelectedIndex('payment');
        break;
      case PATHS.PAYMENT_HISTORY:
        setSelectedIndex('payment_history');
        break;
      case PATHS.PAYMENT_COIN:
        setSelectedIndex('payment_coin');
        break;
      case PATHS.RECURRING_PAYMENTS:
        setSelectedIndex('recurring_payment');
        break;
      case PATHS.REQUEST_PAYMENTS:
        setSelectedIndex('request_payment');
        break;
      case PATHS.REFUND_PAYMENTS:
        setSelectedIndex('refund_payment');
        break;
      case PATHS.SETTINGS_PAYMENT:
        setSelectedIndex('setting_payment');
        break;
      case PATHS.HELP_PAYMENT:
        setSelectedIndex('help_payment');
        break;
      case PATHS.PAYMENT_TERMS:
        setSelectedIndex('payment_terms');
        break;
      case PATHS.PAYMENT_BANK:
        setSelectedIndex('account_bank');
    }
  }, [match.path]);

  const renderHeader = () => {
    return (
      <Typography className={classes.title} fontWeight={700} variant="h5">
        Đơn đặt hàng và thanh toán
      </Typography>
    );
  };

  const renderBody = () => {
    switch (match.path) {
      case PATHS.PAYMENT:
      case PATHS.PAYMENT_HISTORY:
      case PATHS.RECURRING_PAYMENTS:
      case PATHS.REQUEST_PAYMENTS:
      case PATHS.REFUND_PAYMENTS:
      case PATHS.SETTINGS_PAYMENT:
      case PATHS.HELP_PAYMENT:
      case PATHS.PAYMENT_TERMS:
      case PATHS.PAYMENT_COIN:
      case PATHS.PAYMENT_BANK:
        return (
          <ListButton
            item={listMenuOptions.filter(el => el.position === 'top')}
            selectedItem={selectedIndex}
            width={'350px'}
            styleAccordionDetail={{ padding: '3px' }}
            colorIcon={true}
            typeAction={'action'}
          />
        );

      default:
        return null;
    }
  };

  return (
    <div className={classes.root}>
      <div>{renderHeader()}</div>
      <div>{renderBody()}</div>
    </div>
  );
};
export default PaymentLeft;
