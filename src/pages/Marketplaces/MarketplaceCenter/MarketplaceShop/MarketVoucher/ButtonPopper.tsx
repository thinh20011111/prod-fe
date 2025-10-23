import {
  Box,
  Button,
  Card,
  CardActions,
  CardContent,
  CardMedia,
  CircularProgress,
  ListItemText,
  Popper,
  Radio,
  Stack,
  Typography
} from '@mui/material';
import { makeStyles, useTheme } from '@mui/styles';
import React from 'react';
import ClickOutHandler from 'react-onclickout';
import {
  getListVoucherShopApi,
  saveVoucherApi
} from 'src/apis/socialMarketplace.api';
import { convertISO8086toLDate } from 'src/common/string';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import InputText from 'src/components/Input/SocialInput/InputText';
import {
  convertMoneyToVietnameseDongString,
  handlePrice
} from 'src/helpers/string';
import avatarDefault from 'src/assets/images/avatar_default.jpg';
import { buttonColor } from 'src/constants/styles';
import boxNodata from 'src/assets/images/marketPlace/box.png';

const useStyles = makeStyles((theme: any) => ({
  root: {
    width: '450px',
    padding: '20px 0px 10px 20px',
    position: 'relative',
    border: theme.palette.border.light,
    backgroundColor: theme.palette.background.primary
  },
  buttonSelectVoucher: {
    cursor: 'pointer',
    lineHeight: '21px',
    width: 'fit-content',
    textAlign: 'right'
  },
  wrapSearch: {
    display: 'flex',
    gap: '10px',
    padding: '10px',
    marginRight: '20px',
    backgroundColor: theme.palette.background.secondary,
    alignItems: 'center',
    justifyContent: 'center'
  },
  wrapListVoucher: {
    marginTop: '20px',
    height: '36vh',
    overflow: 'auto'
  },
  wrapList: {
    width: '100%',
    marginTop: '3px',
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
    paddingRight: '18px',
    marginBottom: '20px'
  },
  wrapAction: {
    width: '100%',
    display: 'flex',
    justifyContent: 'flex-end',
    paddingTop: '10px',
    paddingRight: '13px',
    gap: '10px',
    borderTop: theme.palette.border.light,
    marginTop: '20px'
  },
  loading: {
    width: '100%',
    height: '20vh',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center'
  }
}));

const ButtonPopper = props => {
  const {
    id,
    open,
    anchorEl,
    setAnchorEl,
    rowSelected,
    listCartSelected,
    setListCartSelected
  } = props;
  const classes = useStyles();
  const theme: any = useTheme();
  const [isLoading, setIsLoading] = React.useState<boolean>(true);
  const [voucherList, setVoucherList] = React.useState<any>([]);
  const [codeSearchVoucher, setCodeSearchVoucher] = React.useState('');
  const [checkedValues, setCheckedValues] = React.useState<any>([]);

  const getListVoucherShop = async (params, pageId) => {
    let res = await getListVoucherShopApi(pageId, params);
    if (res.status === 200) {
      setVoucherList(res.data.data);
      setIsLoading(false);
    }
  };

  React.useEffect(() => {
    if (open) {
      setIsLoading(true);
      getListVoucherShop(
        { page_id: rowSelected.page_id, time: 'now' },
        rowSelected.page_id
      );
    }
  }, []);

  React.useEffect(() => {
    const valueVoucher = listCartSelected.map(item => item?.shop_voucher?.code);
    setCheckedValues(valueVoucher);
  }, [listCartSelected]);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const updatedListCartSelected = listCartSelected.map(el => {
      if (el.page_id === rowSelected.page_id) {
        if (checkedValues.includes(event.target.value)) {
          const { shop_voucher, ...rest } = el;
          return rest;
        } else {
          return {
            ...el,
            shop_voucher: voucherList.find(
              item => item.code === event.target.value
            )
          };
        }
      }
      return el;
    });

    setListCartSelected(updatedListCartSelected);
  };

  const handleSaveVoucher = async voucher => {
    try {
      const dataSaveVoucher = {
        voucher_code: voucher.code
      };

      const res = await saveVoucherApi(dataSaveVoucher);
      if (res.status === 200) {
        getListVoucherShop(
          { page_id: rowSelected.page_id, time: 'now' },
          rowSelected.page_id
        );
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <ClickOutHandler onClickOut={() => setAnchorEl(null)}>
      <Popper id={id} open={open} anchorEl={anchorEl} placement="bottom-end">
        <Box className={classes.root}>
          <Typography>{rowSelected.title}</Typography>
          <Box className={classes.wrapSearch}>
            <Typography sx={{ width: '155px' }} fontSize={14}>
              Mã Voucher
            </Typography>
            <InputText
              value={codeSearchVoucher}
              action={value => {
                setCodeSearchVoucher(value);
              }}
              handleKeyDown={e => {
                if (e.key === 'Enter') {
                  getListVoucherShop(
                    {
                      page_id: rowSelected.page_id,
                      q: codeSearchVoucher ? codeSearchVoucher : null,
                      time: 'now'
                    },
                    rowSelected.page_id
                  );
                }
              }}
              placeholder="Nhập mã Voucher của Shop"
              styleInput={{
                borderRadius: '8px',
                fontSize: '14px'
              }}
            />
            <ButtonInherit
              label={<Typography fontSize={14}>Tìm Kiếm</Typography>}
              action={() => {
                getListVoucherShop(
                  {
                    page_id: rowSelected.page_id,
                    q: codeSearchVoucher ? codeSearchVoucher : null,
                    time: 'now'
                  },
                  rowSelected.page_id
                );
              }}
              style={{ width: '150px !important', height: '45px' }}
            />
          </Box>
          <Box className={classes.wrapListVoucher}>
            <Box className={classes.wrapList}>
              {isLoading ? (
                <Box className={classes.loading}>
                  <CircularProgress size={20} />
                </Box>
              ) : voucherList.length > 0 ? (
                voucherList.map(item => (
                  <Card
                    key={item.id}
                    sx={{
                      display: 'flex',
                      boxShadow:
                        'rgba(60, 64, 67, 0.3) 0px 1px 2px 0px, rgba(60, 64, 67, 0.15) 0px 2px 6px 2px'
                    }}
                  >
                    <CardMedia
                      component="img"
                      sx={{
                        width: 118,
                        height: 118,
                        borderRight: theme.palette.border.light,
                        borderLeft: theme.palette.border.light
                      }}
                      image={item.page?.avatar_media?.show_url || avatarDefault}
                      alt="vouchers"
                    />
                    <Box
                      sx={{
                        display: 'flex',
                        flexDirection: 'column',
                        flex: '1 0 '
                      }}
                    >
                      <CardContent>
                        <ListItemText
                          primary={
                            item.discount_type === 'fix_amount'
                              ? `Giảm ${handlePrice(item.amount)}`
                              : `Giảm ${item.amount}%`
                          }
                          secondary={`Đơn Tối Thiểu ${convertMoneyToVietnameseDongString(
                            item.minimum_basket_price
                          )}`}
                        />

                        <Typography
                          fontSize={13}
                          variant="caption"
                          color="text.secondary"
                        >
                          HSD {convertISO8086toLDate(item.end_time)}
                        </Typography>
                      </CardContent>
                    </Box>
                    <CardActions
                      sx={{
                        display: 'flex',
                        justifyContent: 'flex-end'
                      }}
                    >
                      {item?.voucher_relationships.saved_voucher ? (
                        <Radio
                          checked={
                            listCartSelected.find(
                              el => el.page_id === rowSelected.page_id
                            )?.shop_voucher?.code === item.code
                          }
                          onClick={(e: any) => handleChange(e)}
                          value={item.code}
                          name="voucher-selected"
                          inputProps={{ 'aria-label': item.code }}
                        />
                      ) : (
                        <ButtonInherit
                          label="Lưu"
                          action={() => handleSaveVoucher(item)}
                        />
                      )}
                    </CardActions>
                  </Card>
                ))
              ) : (
                <Stack mt={12} alignItems="center">
                  <img
                    src={boxNodata}
                    alt="noProduct"
                    width={100}
                    height="auto"
                  />
                  <Typography sx={{ padding: '20px 0px', color: '#ccc' }}>
                    Không có mã giảm giá nào của Shop
                  </Typography>
                </Stack>
              )}
            </Box>
          </Box>
          <Box className={classes.wrapAction}>
            <Button
              onClick={() => setAnchorEl(null)}
              style={{
                textTransform: 'none'
              }}
            >
              TRỞ LẠI
            </Button>

            <ButtonInherit
              action={() => setAnchorEl(null)}
              color={buttonColor.backgroundColor}
              style={{ fontSize: '14px' }}
              label="OK"
            />
          </Box>
        </Box>
      </Popper>
    </ClickOutHandler>
  );
};

export default ButtonPopper;
