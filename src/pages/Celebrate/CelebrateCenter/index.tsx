import React from 'react';import { Box, Typography, Grid, TextField } from '@mui/material';
import { createStyles, makeStyles, useTheme } from '@mui/styles';
import imageCelebrate from 'src/assets/images/Kỷ niệm.jpg';
import ListButton from 'src/components/List/ListButton';
import { useHistory, useRouteMatch } from 'react-router-dom';
import { PATHS } from 'src/constants/paths';
import Button from 'src/components/Button/Button';
import { buttonColor } from 'src/constants/styles';
const useStyles = makeStyles((theme: any) =>
  createStyles({
    root: {
      margin: '20px 0 !important',
      width: '100%',
      display: 'flex',
      justifyContent: 'center'
    },
    boxbody: {
      maxWidth: '680px',
      width: '680px',
      height: '230px',
      borderRadius: '6px',
      overflow: 'hidden',
      backgroundColor: theme.palette.background.primary,
      margin: '0 6px'
    }
  })
);

const CelebrateCenter = () => {
  const classes = useStyles();
  const match = useRouteMatch();
  const [listSelected, setListSelected] = React.useState([]);

  const listNotifi = [
    {
      parent: [
        {
          id: 1,
          title: 'Tất cả kỷ niệm',
          styleTitle: { fontWeight: '600' },
          expandInfo: 'Chúng tôi sẽ chỉ thông báo một lần mỗi ngày',
          expandInfoStyle: { fontSize: 13 },
          checkbox: true
        },
        {
          id: 2,
          title: 'Tin nổi bật',
          styleTitle: { fontWeight: '600' },
          expandInfo:
            'Chúng tôi sẽ cập nhật thông tin định kỳ cho bạn về một số kỷ niệm.',
          expandInfoStyle: { fontSize: 13 },
          checkbox: true
        },
        {
          id: 3,
          title: 'Không có',
          styleTitle: { fontWeight: '600' },
          expandInfo: 'Chúng tôi sẽ không thông báo về kỷ niệm.',
          expandInfoStyle: { fontSize: 13 },
          checkbox: true
        }
      ]
    }
  ];
  const renderBody = () => {
    switch (match.path) {
      case PATHS.CELEBRATE: {
        return (
          <Box className={classes.boxbody}>
            <div>
              <img
                src={imageCelebrate}
                alt="imgLeft"
                style={{ width: '100%', height: '130px' }}
              />
            </div>
            <div>
              <Typography
                sx={{
                  fontSize: 20,
                  fontWeight: 400,
                  textAlign: 'center',
                  padding: '16px'
                }}
              >
                Chúng tôi hy vọng bạn thích ôn lại và chia sẻ kỷ niệm trên Emso,
                từ các kỷ niệm gần đây nhất đến những kỷ niệm ngày xa xưa.
              </Typography>
            </div>
          </Box>
        );
      }
      case PATHS.CELEBRATENOTIFI: {
        return (
          <Box
            className={classes.boxbody}
            sx={{ padding: '16px', height: '310px' }}
          >
            <div>
              <Typography
                sx={{
                  fontSize: 17,
                  fontWeight: 600,
                  textAlign: 'start'
                }}
              >
                Notifications
              </Typography>
              <Typography
                sx={{
                  fontSize: 15,
                  textAlign: 'start',
                  paddingTop: '6px'
                }}
              >
                Bạn có thể chọn tần suất nhận thông báo về kỷ niệm của mình.
              </Typography>
            </div>
            {listNotifi.map((el: any, index) => (
              <Box key={el}>
                <ListButton
                  item={el.parent}
                  width={'100%'}
                  chooseItem={listSelected}
                  setChooseItem={setListSelected}
                  styleAccordionDetail={{ padding: '3px' }}
                  stylePadding={{ padding: '0px !important', margin: '6px 0' }}
                  styleMargin={{ margin: '0px 5px 0px 0px !important' }}
                  typeAction={'action'}
                />
              </Box>
            ))}
          </Box>
        );
      }
      case PATHS.CELEBRATEHIDE: {
        return (
          <Box className={classes.boxbody} sx={{ height: '250px' }}>
            <Box sx={{ padding: '16px' }}>
              <Box>
                <Typography
                  sx={{
                    fontSize: 17,
                    fontWeight: 600,
                    textAlign: 'start'
                  }}
                >
                  Ẩn Kỷ niệm về mọi người
                </Typography>
              </Box>
              <Box>
                <Typography sx={{ fontSize: 15 }}>
                  Hãy cho biết bạn không muốn thấy ai trong kỷ niệm của mình.
                  Chúng tôi sẽ không gửi thông báo cho họ.
                </Typography>
              </Box>
              <Box sx={{ width: '100%', padding: '10px' }}>
                <TextField
                  label="Bắt đầu nhập tên..."
                  variant="outlined"
                  sx={{
                    width: '100%'
                  }}
                  InputProps={{
                    sx: {
                      '&.Mui-focused fieldset': {
                        borderColor: `${buttonColor.backgroundColor} !important`
                      }
                    }
                  }}
                />
              </Box>
              <Box sx={{ padding: '20px', width: '100%' }}>
                <Button label="Lưu" disabled />
              </Box>
            </Box>
          </Box>
        );
      }
    }
  };

  return <Grid className={classes.root}>{renderBody()}</Grid>;
};

export default CelebrateCenter;
