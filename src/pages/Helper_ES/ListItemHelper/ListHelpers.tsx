import FileCopyIcon from '@mui/icons-material/FileCopy';
import {
  Box,
  Button,
  Card,
  CardActionArea,
  CardContent,
  CardMedia,
  Divider,
  Grid,
  Link,
  Typography
} from '@mui/material';
import { makeStyles } from '@mui/styles';
import React from 'react';
import { useTheme } from '@mui/material/styles';
import { buttonColor } from 'src/constants/styles';
const useStyles = makeStyles((theme: any) => ({
  boxBanner: {
    backgroundImage:
      theme.palette.mode === 'dark'
        ? 'linear-gradient(to bottom, button.custom.color, 30%, black)'
        : 'linear-gradient(to bottom, button.custom.color, 30%, #fff) ',
    height: '300px'
  },
  imageBanner: {
    width: '80%',
    height: '50%',
    marginTop: '70px',
    objectFit: 'cover'
  },
  imageHelper: {
    width: '50%',
    height: '100%',
    margin: '0px auto',
    position: 'relative',
    backgroundColor: buttonColor.backgroundColor,
    borderBottomRightRadius: '20px',
    borderBottomLeftRadius: '20px',
    textAlign: 'center'
  },
  textBanner: {
    width: '100%',
    display: 'flex',
    justifyContent: 'space-between',
    position: 'absolute',
    bottom: '0',
    paddingBottom: '30px'
  },
  title: {
    fontSize: '22px !important',
    fontWeight: 'bold !important',
    color: '#fff',
    marginLeft: '40px !important'
  },
  buttonCopy: {
    backgroundColor: '#fff !important',
    marginRight: '30px !important',
    width: '180px',
    height: '36px',
    borderRadius: '10px !important',
    fontWeight: '600 !important'
  },
  content: {
    width: '50%',
    margin: '0px auto',
    padding: '20px 0px 120px'
  },
  linkTitle: {
    display: 'inherit !important',
    fontSize: '17px',
    fontWeight: '500 !important',
    marginTop: ' 5px !important',
    cursor: 'pointer'
  },
  boxLink: {
    marginTop: '20px'
  },
  cardAction: {
    backgroundColor: '#ccc'
  },
  cardMedia: {
    width: '50% !important',
    margin: '40px auto 0px'
  },
  titleBold: {
    fontSize: '20px !important',
    fontWeight: '600 !important'
  },
  lineClamp: {
    display: '-webkit-box',
    WebkitLineClamp: '3',
    WebkitBoxOrient: 'vertical',
    overflow: 'hidden'
  },
  listItem: {
    listStyleType: 'disc',
    marginTop: '10px'
  },
  boxHelper: {
    backgroundColor:
      theme.palette.mode === 'dark' ? 'black !important' : '#f0f2f5 !important',
    borderRadius: '8px',
    padding: '10px',
    margin: '25px 0px'
  }
}));
const ListHelper = props => {
  const theme = useTheme();
  const { listHelpers } = props;
  const classes = useStyles();
  return (
    <Box>
      {listHelpers?.map((item, index) => (
        <Box
          key={index}
          sx={{
            backgroundColor:
              theme.palette.mode === 'dark'
                ? 'black !important'
                : '#fff !important'
          }}
        >
          <Box className={classes.boxBanner}>
            <Box className={classes.imageHelper}>
              <img
                className={classes.imageBanner}
                src={item.banner}
                alt="banner"
              />
              <Box className={classes.textBanner}>
                <Typography className={classes.title}>{item.title}</Typography>
                <Button
                  startIcon={<FileCopyIcon />}
                  className={classes.buttonCopy}
                  sx={{ textTransform: 'inherit' }}
                >
                  Sao chép liên kết
                </Button>
              </Box>
            </Box>
          </Box>
          <Box className={classes.content}>
            <Box>
              {item?.boxHelper ? (
                <Box className={classes.boxHelper}>{item?.boxHelper}</Box>
              ) : null}
              {item?.subText.map((el: any, index) => (
                <React.Fragment key={index + 'listHelpers'}>
                  <Typography
                    sx={{
                      marginTop: '15px',
                      fontSize: el?.label_bold ? '20px' : '16px',
                      fontWeight: el?.label_bold ? 'bold' : 'normal'
                    }}
                  >
                    {el?.label_bold ? el?.label_bold : el.label}
                  </Typography>
                  {el?.subLabel ? (
                    <ul>
                      {el.subLabel?.map((li, index) => (
                        <li key={index} className={classes.listItem}>
                          {li?.sb_label}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </React.Fragment>
              ))}
            </Box>
            <Divider sx={{ margin: '40px 0px' }} />
            <Box>
              <Typography className={classes.titleBold}>
                Bài viết phổ biến
              </Typography>
              <Box className={classes.boxLink}>
                {item.subTitle.map((il: any, index) => (
                  <Link
                    key={index + 'il'}
                    href="#"
                    className={classes.linkTitle}
                    underline="hover"
                  >
                    {il?.sb_title}
                  </Link>
                ))}
              </Box>
            </Box>
            <Divider sx={{ margin: '40px 0px' }} />
            <Box>
              <Typography className={classes.titleBold}>
                Chủ đề liên quan
              </Typography>
              <Grid container spacing={3}>
                {item?.subCard.map((im: any, index) => (
                  <Grid key={index + 'im'} item xs={4}>
                    <Card
                      sx={{ marginTop: '10px', backgroundColor: '#f0f2f5' }}
                    >
                      <CardActionArea className={classes.cardAction}>
                        <CardMedia
                          component="img"
                          height="140"
                          image={im?.icon}
                          alt="green iguana"
                          className={classes.cardMedia}
                        />
                        <CardContent>
                          <Typography
                            gutterBottom
                            variant="h5"
                            component="div"
                            sx={{ fontSize: '18px', fontWeight: '600' }}
                          >
                            {im?.title_card}
                          </Typography>
                          <Typography
                            variant="body2"
                            color="text.secondary"
                            className={classes.lineClamp}
                          >
                            {im?.sub_card}{' '}
                          </Typography>
                        </CardContent>
                      </CardActionArea>
                    </Card>
                  </Grid>
                ))}
              </Grid>
            </Box>
          </Box>
        </Box>
      ))}
    </Box>
  );
};

export default ListHelper;
