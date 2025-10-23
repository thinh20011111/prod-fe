import { Avatar, Box, Theme, Typography } from '@mui/material';
import { createStyles, makeStyles } from '@mui/styles';
import React from 'react';
import { useRouteMatch } from 'react-router-dom';
import { getDetailNotification } from 'src/apis/socialNoti';
import { getVerificationPage, getVerificationUser } from 'src/apis/socialUser';
import Image from 'src/assets/images/grow/img-approve.jpg';
import {
  convertISO8086toLTime,
  formatDateTimeToStringDateTimeYear
} from 'src/common/string';
const useStyles = makeStyles(
  (theme: Theme) =>
    createStyles({
      root: {
        width: '687px',
        backgroundColor: theme.palette.mode === 'light' ? '#fff' : '#242526',
        marginTop: '20px',
        borderRadius: '10px'
      },
      showContent: {
        width: '100%',
        height: '100%'
      },
      header: {
        display: 'flex',
        width: '100%',
        padding: '16px 20px 0px 20px'
      },
      headerChild: {
        marginLeft: '15px'
      }
    }),
  { index: 1 }
);
interface InfoVerification {
  account: any;
  id: string;
  note: string;
  status: string;
  updated_at: string;
}
export const GrowApprove = () => {
  const classes = useStyles();
  const [infoVerification, setInfoVerification] = React.useState<
    InfoVerification | any
  >();
  const match: any = useRouteMatch();

  const handleGetDetailNoti = async (id: any) => {
    let res = await getDetailNotification(id);
    if (res.status === 200) {
      if (res.data?.account_request_certification) {
        return setInfoVerification({
          note: res.data?.account_request_certification.note,
          updated_at: res.data.created_at
        });
      }
      let data = res.data;
      let notiId =
        data?.page_identity_verification?.id ??
        data?.identity_verification?.id ??
        data?.id;
      getInfoVerification(data, notiId);
    }
  };

  const getInfoVerification = async (data, id: string) => {
    try {
      const checkCallApi = () => {
        if (data?.page_identity_verification?.id) {
          return getVerificationPage(id);
        } else {
          return getVerificationUser(id);
        }
      };
      let res = await checkCallApi();
      if (res.status === 200) {
        setInfoVerification(res.data);
      }
    } catch (err) {
      console.log(err);
    }
  };

  React.useEffect(() => {
    handleGetDetailNoti(match.params?.id);
  }, []);
  return (
    <Box className={classes.root}>
      <Box className={classes.showContent}>
        <div className={classes.header}>
          <Avatar src="/static/media/LogoEmso.79893ace.svg" alt="" />
          <div className={classes.headerChild}>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <Typography sx={{ fontWeight: 700, fontSize: '20px' }}>
                Mạng xã hội EMSO
              </Typography>
              <span style={{ color: 'rgb(101, 103, 107)' }}>
                {' '}
                &nbsp; đã gửi đến bạn Thông báo
              </span>
            </div>
            {infoVerification?.updated_at ? (
              <Typography style={{ color: 'rgb(101, 103, 107)' }}>
                {formatDateTimeToStringDateTimeYear(
                  infoVerification?.updated_at
                )}
                , lúc {convertISO8086toLTime(infoVerification?.updated_at)}
              </Typography>
            ) : null}
          </div>
        </div>
        <div style={{ margin: '30px 23px 25px 23px' }}>
          <Typography sx={{ fontSize: '15px' }}>
            EMSO trân trọng gửi đến bạn lời cảm ơn vì đã sử dụng dịch vụ Xác
            minh danh tính hay Xác minh huy hiệu của EMSO, chúng tôi đã xem xét
            hồ sơ xác minh của bạn lỹ lưỡng. Tuy nhiên chúng tôi nhận thấy còn
            nhiều yếu tố khiến việc xác minh không thành công.Cụ thể như sau:
            {infoVerification ? (
              <span style={{ marginLeft: '5px', color: '#ff0000d6' }}>
                {infoVerification?.note + '.'}
              </span>
            ) : (
              <span tyle={{ marginLeft: '5px', color: '#ff0000d6' }}>
                Không hợp lệ.
              </span>
            )}
          </Typography>
          <Typography sx={{ fontSize: '15px' }}>
            EMSO hy vọng sẽ được sớm nhận được thông tin xác minh phù hợp hơn
            trong thời gian tới
          </Typography>
          <Typography sx={{ fontSize: '15px' }}>Trân trọng cảm ơn!</Typography>
        </div>
        <div style={{ marginBottom: '50px', paddingBottom: '50px' }}>
          <img width="100%" height="430px" src={Image} alt="picture" />
        </div>
      </Box>
    </Box>
  );
};
