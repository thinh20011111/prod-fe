import React, { useState } from 'react';
import { makeStyles, createStyles } from '@mui/styles';
import {
  Card,
  Theme,
  Typography,
  ListItem,
  ListItemIcon,
  ListItemText,
  Grid,
  Box
} from '@mui/material';
import { boxShadow } from 'src/constants/styles';
import { formatDateTimeToStringDateTime } from 'src/common/string';
import Button from 'src/components/Button/Button';
import { Link, useHistory } from 'react-router-dom';
import AvatarSocial from 'src/components/ProfileCardImage/AvatarSocial';
import avatar_default from 'src/assets/images/avatar_default.jpg';
import DialogReport from 'src/components/Dialog/DialogReport';
import { useSelector } from 'react-redux';
const useStyles = makeStyles(
  (theme: Theme) =>
    createStyles({
      cardRoot: {
        margin: '20px 0px',
        borderRadius: '10px !important',
        padding: 20,
        ...boxShadow,
        border: '0px !important'
      },
      listRoot: { width: '100%', margin: '10px 0' },
      typography: {
        margin: 0,
        marginBottom: 0,
        fontWeight: 'bold'
      },
      wrapText: {
        wordBreak: 'break-word',
        fontSize: '14px !important'
      },
      boxHeadr: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '10px'
      },
      boxFixed: {
        backgroundColor: 'rgba(0,0,0,0.20)',
        position: 'fixed',
        top: 60,
        left: 0,
        bottom: 0,
        right: 0,
        zIndex: 2000,
        margin: 0,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center'
      },
      boxIcon: {
        background: 'transparent',
        width: '40px',
        height: '40px',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: ' rgba(0,0,0,0.10)',
        borderRadius: '50%',
        '&:hover': {
          backgroundColor: ' rgba(0,0,0,0.20)',
          cursor: 'pointer'
        }
      },
      divTitle: {
        display: 'flex',
        alignItems: 'center',
        padding: '8px 8px 16px 8px'
      },
      divText: {
        display: 'flex',
        alignItems: 'center',
        padding: '0 16px 16px',
        borderBottom: '1px solid #e5e5e5'
      },
      boxInfomation: {
        position: 'absolute',
        top: 20,
        left: 0,
        borderRadius: '6px',
        boxShadow: '0px 0px 10px 0px #9999',
        width: '320px',
        padding: '12px',
        background: '#fff',
        cursor: 'default'
      }
    }),
  { index: 1 }
);

function PageTransparency(props: any) {
  const { pageInfo } = props;
  const classes = useStyles();
  const history = useHistory();
  const userInfo = useSelector((state: any) => state?.userReducer);
  const [openDialogReport, setOpenDialogReport] = useState(false);
  const [open, setOpen] = React.useState(false);
  const [openInfomation, setOpenInfomation] = useState(false);
  const ReportInfo = useSelector(
    (state: any) => state.socialReportReducer.listReport
  );
  const [openInfomationHistory, setOpenInfomationHistory] =
    React.useState(false);
  return (
    <Grid md={12} lg={12} xs={12} sm={12}>
      <Card
        className={classes.cardRoot}
        variant="outlined"
        sx={{
          backgroundColor: 'background.primary'
        }}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'column'
          }}
        >
          <div className={classes.boxHeadr}>
            <Typography className={classes.typography} style={{ fontSize: 19 }}>
              <b>Tính minh bạch của trang</b>
            </Typography>
            <Button
              label="Xem tất cả"
              style={{
                background: 'transparent',
                width: '100px',
                '&:hover': {
                  backgroundColor: ' rgba(25, 118, 210, 0.04)',
                  cursor: 'pointer'
                }
              }}
              action={() => setOpen(true)}
            />
          </div>
          <Typography className={classes.typography} variant="body2">
            EMSO sẽ hiển thị thông tin để bạn hiểu rõ hơn về mục đích của Trang.
            Hãy xem hành động của những người quản lý và đăng nội dung.
          </Typography>
        </div>
        <div className={classes.listRoot}>
          <ListItem>
            <ListItemIcon
              style={{
                borderRadius: '50%'
              }}
            >
              <i
                style={{ color: '#000 !important' }}
                className="fa-solid fa-flag-checkered"
              ></i>
            </ListItemIcon>
            <ListItemText
              primary={
                <Typography className={classes.wrapText}>
                  <b>
                    Trang được tạo vào{' '}
                    {formatDateTimeToStringDateTime(pageInfo.created_at, false)}
                  </b>
                </Typography>
              }
            />
          </ListItem>
        </div>
      </Card>
      <Card
        className={classes.cardRoot}
        variant="outlined"
        sx={{ backgroundColor: 'background.primary' }}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'column'
          }}
        >
          <div className={classes.boxHeadr}>
            <Typography className={classes.typography} style={{ fontSize: 19 }}>
              <b>Thêm doanh nghiệp vào Emso</b>
            </Typography>
          </div>
          <Typography className={classes.typography} variant="body2">
            Giới thiệu về công việc của bạn, tạo quảng cáo và kết nối với khách
            hàng hoặc người ủng hộ.
          </Typography>
        </div>
        <div className={classes.listRoot}>
          <Button
            label="Tạo Trang"
            action={() => history.push('/pages/creation')}
          />
        </div>
      </Card>
      {open && (
        <Box className={classes.boxFixed}>
          <Card
            className={classes.cardRoot}
            variant="outlined"
            sx={{
              backgroundColor: 'background.primary',
              margin: 0,
              width: '560px',
              overflow: 'unset'
            }}
          >
            <div
              className={classes.boxHeadr}
              style={{
                borderBottom: '1px solid #e5e5e5',
                paddingBottom: '10px'
              }}
            >
              <Typography
                className={classes.typography}
                style={{ fontSize: 19 }}
              >
                <b>Tính minh bạch của Trang</b>
              </Typography>
              <Box className={classes.boxIcon} onClick={() => setOpen(false)}>
                <i className="fa-solid fa-xmark" style={{ fontSize: 24 }}></i>
              </Box>
            </div>
            <div
              style={{
                display: 'flex',
                flexDirection: 'column'
              }}
            >
              <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                <div className={classes.divTitle}>
                  <Typography
                    className={classes.typography}
                    sx={{
                      fontSize: 17,
                      fontWeight: 600
                    }}
                    variant="body2"
                  >
                    Thông tin về Trang của {pageInfo?.title}
                  </Typography>
                  <div
                    style={{
                      marginLeft: '10px',
                      position: 'relative'
                    }}
                  >
                    <div
                      className={classes.boxIcon}
                      style={{
                        width: '20px',
                        height: '20px',
                        // background: '#8c939d'
                      }}
                      onClick={() => setOpenInfomation(!openInfomation)}
                    >
                      <i
                        className="fa-duotone fa-exclamation"
                        style={{
                          fontSize: '15px',
                          // color: '#fff'
                        }}
                      ></i>
                    </div>
                    {openInfomation && (
                      <div
                        className={classes.boxInfomation}
                        onMouseLeave={() => setOpenInfomation(false)}
                      >
                        <div>
                          <Typography
                            className={classes.typography}
                            style={{color : '#000000'}}
                            sx={{
                              fontSize: 17,
                              fontWeight: 600
                            }}
                            variant="body2"
                          >
                            Thông tin về Trang của {pageInfo?.title}
                          </Typography>
                        </div>
                        <div>
                          <Typography
                            className={classes.typography}
                            style={{color : '#000000'}}
                            sx={{
                              fontSize: 15,
                              marginTop: '12px',
                              padding: '0 4px 12px 4px'
                            }}
                            variant="body2"
                          >
                            Emso sẽ hiển thị thông tin để bạn hiểu rõ hơn về mục
                            đích của Trang. Hãy xem hành động của những người
                            quản lý và đăng nội dung.
                          </Typography>
                        </div>
                        <Button
                          label="Tìm hiểu thêm"
                          style={{ cursor: 'pointer' }}
                          action={() =>
                            history.push(
                              '/help_item/report_content?helpref=hc_enav'
                            )
                          }
                        />
                      </div>
                    )}
                  </div>
                </div>
                <div className={classes.divText}>
                  <AvatarSocial
                    type={pageInfo?.avatar_media?.type}
                    avatarObj={
                      pageInfo?.avatar_media?.preview_url
                        ? pageInfo?.avatar_media?.preview_url
                        : avatar_default
                    }
                    style={{ width: 64, height: 64, margin: ' 0 15px 0 0' }}
                  />
                  <div>
                    <Typography
                      className={classes.typography}
                      sx={{ fontWeight: 600, fontSize: 15 }}
                      variant="body2"
                    >
                      {pageInfo?.title}
                    </Typography>
                    <Typography
                      className={classes.typography}
                      sx={{ fontSize: 15 }}
                      variant="body2"
                    >
                      {pageInfo?.username}
                    </Typography>
                  </div>
                </div>
              </Box>
              <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                <div className={classes.divTitle}>
                  <Typography
                    className={classes.typography}
                    sx={{
                      fontSize: 17,
                      fontWeight: 600
                    }}
                    variant="body2"
                  >
                    Lịch sử
                  </Typography>
                  <div
                    style={{
                      marginLeft: '10px',
                      position: 'relative'
                    }}
                  >
                    <div
                      className={classes.boxIcon}
                      style={{
                        width: '20px',
                        height: '20px',
                        // background: '#8c939d'
                      }}
                      onClick={() =>
                        setOpenInfomationHistory(!openInfomationHistory)
                      }
                    >
                      <i
                        className="fa-duotone fa-exclamation"
                        style={{
                          fontSize: '15px',
                          // color: '#fff'
                        }}
                      ></i>
                    </div>
                    {openInfomationHistory && (
                      <div
                        className={classes.boxInfomation}
                        onMouseLeave={() => setOpenInfomationHistory(false)}
                      >
                        <div>
                          <Typography
                            className={classes.typography}
                            style={{color : '#000000'}}
                            sx={{
                              fontSize: 17,
                              fontWeight: 600
                            }}
                            variant="body2"
                          >
                            Lịch sử
                          </Typography>
                        </div>
                        <div>
                          <Typography
                            className={classes.typography}
                            style={{color : '#000000'}}
                            sx={{
                              fontSize: 15,
                              marginTop: '12px',
                              padding: '0 4px 12px 4px'
                            }}
                            variant="body2"
                          >
                            Khi tên thay đổi, bạn có thể biết liệu mục đích của
                            Trang có thay đổi theo thời gian không. Việc hợp
                            nhất Trang nghĩa là Trang này gộp số người theo dõi
                            của mình với Trang khác.
                          </Typography>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
                {pageInfo?.created_at && (
                  <div className={classes.divText}>
                    <div
                      className={classes.boxIcon}
                      style={{
                        // background: '#f0f2f5',
                        cursor: 'default',
                        marginRight: '15px'
                      }}
                    >
                      <i
                        className="fa-solid fa-pen-to-square"
                        style={{ fontSize: 20 }}
                      ></i>
                    </div>
                    <div>
                      <Typography
                        className={classes.typography}
                        sx={{ fontWeight: 600, fontSize: 15 }}
                        variant="body2"
                      >
                        <b>
                          Trang được tạo vào{' '}
                          {formatDateTimeToStringDateTime(
                            pageInfo.created_at,
                            false
                          )}
                        </b>
                      </Typography>
                    </div>
                  </div>
                )}
              </Box>
              <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                <div>
                  <Typography
                    className={classes.typography}
                    sx={{
                      fontSize: 17,
                      fontWeight: 600,
                      padding: '8px 8px 16px 8px'
                    }}
                    variant="body2"
                  >
                    Quảng cáo từ Trang này
                  </Typography>
                </div>
                <div className={classes.divText}>
                  <div
                    className={classes.boxIcon}
                    style={{
                      // background: '#f0f2f5',
                      cursor: 'default',
                      marginRight: '15px'
                    }}
                  >
                    <i
                      className="fa-solid fa-tv-retro"
                      style={{ fontSize: 20 }}
                    ></i>
                  </div>
                  <div>
                    <Typography
                      className={classes.typography}
                      sx={{ fontWeight: 600, fontSize: 15 }}
                      variant="body2"
                    >
                      <b>Trang này hiện không chạy quảng cáo.</b>
                    </Typography>
                  </div>
                </div>
              </Box>
            </div>
            <div className={classes.listRoot}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  padding: '8px 8px 16px 8px'
                }}
              >
                <div
                  className={classes.boxIcon}
                  style={{
                    width: '20px',
                    height: '20px',
                    // background: '#8c939d',
                    borderRadius: '4px',
                    marginRight: '10px',
                    cursor: 'default'
                  }}
                >
                  <i
                    className="fa-duotone fa-exclamation"
                    style={{
                      fontSize: '15px',
                      // color: '#fff'
                    }}
                  ></i>
                </div>
                <Box
                  onClick={() => {
                    setOpenDialogReport(true);
                    setOpen(false);
                  }}
                  className={classes.typography}
                  style={{
                    fontWeight: 600,
                    fontSize: 15,
                    cursor: 'pointer'
                  }}
                >
                  <b>Tìm hỗ trợ hoặc báo cáo Trang</b>
                </Box>
              </div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'end',
                  marginTop: '10px'
                }}
              >
                <Button
                  label="Đóng"
                  style={{ width: '120px' }}
                  action={() => setOpen(false)}
                />
              </div>
            </div>
          </Card>
        </Box>
      )}
      {openDialogReport && (
        <DialogReport
          open={openDialogReport}
          handleClose={() => {
            setOpenDialogReport(false);
            setOpen(true);
          }}
          title={'Báo cáo'}
          headerText={'Tìm hỗ trợ hoặc báo cáo Trang'}
          headerSubText={'Bạn có thể báo cáo trang này sau khi chọn vấn đề.'}
          listCategoriesReport={ReportInfo}
          accountReport={userInfo}
          typeReport={'account'}
        />
      )}
    </Grid>
  );
}

export default PageTransparency;
