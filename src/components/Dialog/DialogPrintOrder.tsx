import { Avatar, Box, Grid, Theme } from '@mui/material';
import Dialog from '@mui/material/Dialog';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import Slide from '@mui/material/Slide';
import Typography from '@mui/material/Typography';
import { TransitionProps } from '@mui/material/transitions';
import { createStyles, makeStyles } from '@mui/styles';
import * as React from 'react';
import { useReactToPrint } from 'react-to-print';
import { handlePrice } from 'src/helpers/string';
import ButtonCustom from 'src/components/Button/Button';
import DialogPrintSelected from 'src/components/Dialog/DialogConfirmDelete';
import ButtonInherit from '../Button/ButtonInherit';
import logoEmso from 'src/assets/images/LogoEmso.svg';
import { buttonColor } from 'src/constants/styles';

const useStyles = makeStyles(
  (theme: Theme) =>
    createStyles({
      headerPrint: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: '#333 !important',
        padding: '10px 20px'
      },
      itemPrint: {
        padding: '0px !important'
      },
      detailPrint: {
        width: '95%',
        height: 'auto',
        border:
          theme.palette.mode === 'dark'
            ? '4px solid #fff !important'
            : '4px solid #333 !important',
        margin: '10px 20px'
      },
      imagePrint: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '10px 60px'
      },
      avatarImage: {
        width: '70px !important',
        height: '70px !important'
      },
      codeOrder: {
        width: '180px !important',
        height: '58px !important',
        borderRadius: 'unset !important'
      },
      titleOrder: {
        marginLeft: '10px !important',
        fontWeight: '600 !important'
      },
      infoUser: {
        display: 'flex',
        marginBottom: '30px',
        padding: '0px 10px',
        borderTop:
          theme.palette.mode === 'dark'
            ? '1px dashed #fff !important'
            : '1px dashed #333 !important',
        borderBottom:
          theme.palette.mode === 'dark'
            ? '1px dashed #fff !important'
            : '1px dashed #333 !important'
      },
      infoLeft: {
        padding: '4px 0px',
        borderRight:
          theme.palette.mode === 'dark'
            ? '1px dashed #fff !important'
            : '1px dashed #333 !important'
      },
      infoRight: {
        padding: '4px 10px'
      },
      textNormal: {
        marginTop: '25px !important',
        fontSize: '14px !important'
      },
      contentProduct: {
        fontSize: '15px !important',
        fontWeight: 'bold !important',
        padding: '2px 10px'
      },
      infoLeftProduct: {
        display: 'flex',
        justifyContent: 'space-between',
        padding: '4px 0px',
        borderRight:
          theme.palette.mode === 'dark'
            ? '1px dashed #fff !important'
            : '1px dashed #333 !important'
      },
      itemFlex: {
        display: 'flex',
        padding: '0px 10px'
      },
      totalOrder: {
        fontSize: '26px !important',
        fontWeight: '500 !important',
        textAlign: 'center'
      },
      userOrder: {
        height: '150px',
        margin: '10px 0px',
        textAlign: 'center',
        border: '1px solid #ccc'
      },
      textConfirm: {
        fontSize: '14px !important',
        fontStyle: 'italic',
        marginTop: '10px'
      },
      textNote: {
        fontSize: '14px !important',
        fontWeight: '500 !important',
        padding: '0px 10px'
      },
      contentDialog: {
        width: '100%',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        flexDirection: 'column'
      },
      wrapButtonPrint: {
        display: 'flex',
        gap: '20px',
        marginTop: '10px'
      }
    }),
  { index: 1 }
);

const Transition = React.forwardRef(function Transition(
  props: TransitionProps & {
    children: React.ReactElement;
  },
  ref: React.Ref<unknown>
) {
  return <Slide direction="up" ref={ref} {...props} />;
});

export default function DialogPrintOrder(props: any) {
  const { open, setOpen, order, handleClose } = props;
  const classes = useStyles();
  const [openPrint, setOpenPrint] = React.useState<any>(false);
  const [stylePrint, setStylePrint] = React.useState<any>('A5');
  const componentRef = React.useRef(null);

  const handlePrint = useReactToPrint({
    content: () => componentRef.current
    // pageStyle: `
    //   @page {
    //     size: ${stylePrint};
    //     margin: 0;
    //     padding: 0;
    //   },
    // `
  });

  return (
    <div>
      <Dialog
        fullScreen
        onClose={handleClose}
        open={open}
        TransitionComponent={Transition}
      >
        <Box className={classes.headerPrint}>
          <Grid>
            <Typography
              variant="h6"
              component="div"
              sx={{ fontSize: '16px', color: '#fff' }}
            >
              Xem trước bản in
            </Typography>
            <ListItem className={classes.itemPrint}>
              <ListItemText
                primary={
                  <Typography sx={{ fontSize: '14px', color: '#fff' }}>
                    Phiếu đã được tạo thành công.1/1 đơn hàng đã in thành công.0
                    in thất bại
                  </Typography>
                }
              />
            </ListItem>
            <ListItem className={classes.itemPrint}>
              <ListItemText
                primary={
                  <Typography sx={{ fontSize: '14px', color: '#fff' }}>
                    Bạn có thể theo dõi tại Shop của tôi - Báo cáo của tôi -
                    Phiếu gửi háng
                  </Typography>
                }
              />
            </ListItem>
          </Grid>
          <Grid>
            <ButtonInherit
              color="#F44E3B"
              label={
                <Typography>
                  <i
                    className="fa-light fa-print"
                    style={{ marginRight: '8px' }}
                  ></i>
                  In phiếu
                </Typography>
              }
              style={{ width: '140px' }}
              action={() => {
                // handlePrint();
                setOpenPrint(true);
              }}
            />
            <ButtonInherit
              color={buttonColor.backgroundColor}
              label={
                <Typography>
                  <i
                    className="fa-light fa-circle-xmark"
                    style={{ marginRight: '8px' }}
                  ></i>
                  Hủy
                </Typography>
              }
              style={{ width: '140px' }}
              action={() => setOpen(false)}
            />
          </Grid>
        </Box>
        <Box
          ref={componentRef}
          id="print-content"
          className={classes.detailPrint}
        >
          <Grid className={classes.imagePrint}>
            <Avatar
              alt="Remy Sharp"
              src={logoEmso}
              className={classes.avatarImage}
            />
            <Grid>
              <Avatar
                alt="Remy Sharp"
                src="https://upload.wikimedia.org/wikipedia/commons/thumb/0/0b/Code_3_of_9.svg/1200px-Code_3_of_9.svg.png"
                className={classes.codeOrder}
              />
              <Typography className={classes.titleOrder}>
                Mã đơn hàng: {order?.id}
              </Typography>
            </Grid>
          </Grid>
          <Grid className={classes.infoUser}>
            <Grid item xl={6} lg={6} md={6} className={classes.infoLeft}>
              <Typography sx={{ fontWeight: 'bold' }}>Từ:</Typography>
              <Typography sx={{ fontSize: '14px' }}>
                {order?.page?.title}
              </Typography>
              <Typography className={classes.textNormal}>
                250 Hai Bà Trưng,Phường Minh Khai,quận Hai Bà Trưng, Hà Nội
              </Typography>
              <Typography className={classes.textNormal}>
                SĐT: 0963581901
              </Typography>
            </Grid>
            <Grid item xl={6} lg={6} md={6} className={classes.infoRight}>
              <Typography sx={{ fontWeight: 'bold' }}>Đến:</Typography>
              <Typography>{order?.delivery_address?.name}</Typography>
              <Typography>
                {order?.delivery_address?.detail_addresses}
              </Typography>
              <Typography>
                SĐT: {order?.delivery_address?.phone_number}
              </Typography>
            </Grid>
          </Grid>
          <Grid sx={{ borderTop: '1px dashed #333' }}>
            <Typography className={classes.contentProduct}>
              Nội dung hàng(Tổng số lượng sản phẩm: {order?.order_items?.length}
              )
            </Typography>
            <Grid
              className={classes.infoUser}
              sx={{ height: '350px', paddingRight: '0px', marginBottom: '0px' }}
            >
              <Grid
                item
                xl={8}
                lg={8}
                md={8}
                className={classes.infoLeftProduct}
                flexDirection="column"
              >
                {order?.order_items?.map((item, index) => (
                  <Typography key={item?.id ?? index} sx={{ fontSize: '14px' }}>
                    {index + 1}.{item?.product_variant?.title}
                  </Typography>
                ))}

                <Grid>
                  <Typography sx={{ fontSize: '12px', fontStyle: 'italic ' }}>
                    Kiểm tra tên sản phẩm và đối chiếu Mã vận đơn/Mã đơn hàng
                    trên ứng dụng MarketSpace trước khi nhận hàng(Lưu ý: Một số
                    sản phẩm có thể bị ẩn do danh sách quá dài)
                  </Typography>
                </Grid>
              </Grid>
              <Grid
                item
                xl={4}
                lg={4}
                md={4}
                className={classes.infoRight}
                sx={{ padding: '0px' }}
              >
                <Grid sx={{ borderBottom: '1px dashed #333' }}>
                  <Avatar
                    alt="Remy Sharp"
                    src="https://vinacheck.vn/media/2019/05/ma-qr-code_vinacheck.vm_001.jpg"
                    sx={{
                      height: '170px',
                      width: '170px',
                      borderRadius: ' unset'
                    }}
                  />
                </Grid>
              </Grid>
            </Grid>
          </Grid>
          <Grid container className={classes.itemFlex}>
            <Grid item xl={6} lg={6} md={6}>
              <Typography sx={{ fontSize: '15px' }}>
                Tiền thu Người nhận:{' '}
              </Typography>
              <Typography className={classes.totalOrder}>
                {handlePrice(order?.order_total)}{' '}
              </Typography>
            </Grid>
            <Grid item xl={6} lg={6} md={6}>
              <Typography sx={{ fontSize: '15px', textAlign: 'center' }}>
                Khối lượng tối đa: 30,000g{' '}
              </Typography>
              <Box className={classes.userOrder}>
                <Typography sx={{ fontSize: '15px', fontWeight: '500' }}>
                  Chữ ký người nhận
                </Typography>
                <Typography className={classes.textConfirm}>
                  Xác nhận hàng nguyên vẹn,không móp/méo,bể/vỡ
                </Typography>
              </Box>
            </Grid>
          </Grid>
          <Typography className={classes.textNote}>
            Chỉ dẫn giao hàng: Không đồng kiểm
          </Typography>
        </Box>

        {openPrint && (
          <DialogPrintSelected
            open={openPrint}
            handleClose={() => setOpenPrint(false)}
            hiddenButton
            title={`In vận đơn cho mã đơn hàng #${order.id}`}
            contentDialog={
              <Box className={classes.contentDialog}>
                <Typography fontStyle="italic">
                  Lưu ý: khổ 52 x 70 mm và khổ 80 x 80 mm chỉ dành cho máy in
                  nhiệt, in và dán trực tiếp lên món hàng
                </Typography>
                <Box className={classes.wrapButtonPrint}>
                  <ButtonCustom
                    solid
                    style={{
                      width: 'auto',
                      paddingLeft: '10px',
                      paddingRight: '10px'
                    }}
                    label="In khổ A5"
                    action={() => {
                      setStylePrint('A5');
                      handlePrint();
                    }}
                  />
                  <ButtonCustom
                    solid
                    style={{
                      width: 'auto',
                      paddingLeft: '10px',
                      paddingRight: '10px'
                    }}
                    label="In khổ 52x70mm"
                    action={() => {
                      setStylePrint('52mm 70mm');
                      handlePrint();
                    }}
                  />
                  <ButtonCustom
                    solid
                    style={{
                      width: 'auto',
                      paddingLeft: '10px',
                      paddingRight: '10px'
                    }}
                    label="In khổ 80x80mm"
                    action={() => {
                      setStylePrint('80mm 80mm');
                      handlePrint();
                    }}
                  />
                </Box>
              </Box>
            }
          />
        )}
      </Dialog>
    </div>
  );
}
