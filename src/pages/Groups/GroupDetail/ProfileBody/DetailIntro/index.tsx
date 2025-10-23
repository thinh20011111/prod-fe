import {
  Box,
  Divider,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Skeleton,
  Theme,
  Typography
} from '@mui/material';
import { makeStyles, createStyles } from '@mui/styles';
import React from 'react';
import { useSelector } from 'react-redux';
import parse from 'html-react-parser';
import { REGEX } from 'src/constants/regex';
import { isJsonString } from 'src/apis/common';
import { formatDateTimeToStringDateTime } from 'src/common/string';
import { boxShadow, buttonColor, lineClamp } from 'src/constants/styles';
import RuleBlock from './RuleBlock';

const useStyles = makeStyles(
  (theme: Theme) =>
    createStyles({
      wrapRoot: {
        width: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'column'
      },
      root: {
        width: '80%',
        padding: 10,
        borderRadius: 10,
        marginTop: 20,
        justifyContent: 'center',
        ...boxShadow
      },
      cardRoot: {
        borderRadius: 10,
        margin: '15px 0'
      },
      grid: {
        height: '100%'
      },
      gridItem: {
        height: '100%'
      },
      title: {
        padding: '10px',
        fontWeight: 'bold'
      },
      listItemText: {
        fontWeight: 'bold'
      },
      listItem: {
        padding: '0 16px',
        alignItems: 'baseline !important'
      },
      titleItem: {
        fontSize: '17px !important',
        fontWeight: '500 !important'
      },
      subTitle: {
        fontWeight: '15px !important',
        // color: '#65676b',
        wordBreak: 'break-word'
      },
      itemIcon: {
        minWidth: '28px !important'
      },
      titleBlock: {
        marginBottom: '15px !important',
        fontSize: '17px !important',
        fontWeight: '500 !important'
      },
      textSee: {
        marginLeft: 5,
        color: buttonColor.backgroundColor,
        fontSize: 14,
        fontWeight: 600,
        transition: 'all .5s ease-in-out',
        '&:hover': {
          background: '-webkit-linear-gradient(#df1717, #b3cf27)',
          '-webkit-background-clip': 'text',
          '-webkit-text-fill-color': 'transparent'
        },
        cursor: 'pointer'
      },
      lineClamp: {
        ...lineClamp(2),
        wordBreak: 'break-word'
      } as any
    }),
  { index: 1 }
);
function Index(props) {
  const classes = useStyles();
  const groupInfor = useSelector(
    (state: any) => state.groupReducer.groupSelected
  );
  const isLoading = useSelector((state: any) => state.groupReducer.isLoading);

  const [seeMore, setSeeMore] = React.useState(false);
  const handleChange = () => {
    setSeeMore(!seeMore);
  };

  const wrapComponent = (icon, primaryText, secondaryText) => {
    return (
      <ListItem className={classes.listItem}>
        <ListItemIcon className={classes.itemIcon}>
          <i style={{}} className={icon}></i>
        </ListItemIcon>
        <ListItemText
          primary={
            <Typography className={classes.titleItem}>{primaryText}</Typography>
          }
          secondary={
            <Typography className={classes.subTitle}>
              {secondaryText}
            </Typography>
          }
        />
      </ListItem>
    );
  };
  const renderTypeGroup = (type: any) => {
    if (type) {
      return wrapComponent(
        'fas fa-lock',
        'Riêng tư',
        'Chỉ thành viên mới nhìn thấy mọi người trong nhóm và những gì họ đăng '
      );
    } else {
      return wrapComponent(
        'fas fa-globe-asia',
        'Công khai',
        'Bất kỳ ai cũng có thể nhìn mọi người trong nhóm và những gì họ đăng'
      );
    }
  };

  const renderHideGroup = (type: any) => {
    if (type) {
      return wrapComponent(
        'fas fa-eye',
        'Hiển thị',
        'Ai cũng có thể tìm nhóm này'
      );
    } else {
      return wrapComponent(
        'fas fa-eye-slash',
        'Không hiển thị',
        'Chỉ có thành viên nhóm mới có thể tìm nhóm này'
      );
    }
  };
  const trimText = (textDescription: string) => {
    let textHtml = parse(
      textDescription
        .split('\n')
        .map(
          word => `<pre><p style="
        white-space: pre-wrap;
        font-family:Segoe UI;
    ">${word}</p></pre>`
        )
        .join('')
    ); //pre giữ nguyên khoảng trắng sau khi parse(html hiểu)
    return textHtml;
  };
  const renderDescription = () => {
    if (!groupInfor?.description) {
      return <Typography>Không có mô tả nào</Typography>;
    } else {
      if (groupInfor?.description?.length < 300) {
        return <Typography>{trimText(groupInfor?.description)}</Typography>;
      } else if (seeMore) {
        return (
          <>
            <Typography>{trimText(groupInfor?.description)}</Typography>
            <span className={classes.textSee} onClick={handleChange}>
              Thu gọn
            </span>
          </>
        );
      } else if (!seeMore) {
        return (
          <>
            <Typography className={classes.lineClamp}>
              {trimText(groupInfor?.description)}
            </Typography>
            <span className={classes.textSee} onClick={handleChange}>
              Xem thêm
            </span>
          </>
        );
      }
    }
  };
  return (
    <div className={classes.wrapRoot}>
      {isLoading ? (
        <Box
          className={classes.root}
          sx={{ backgroundColor: 'background.primary' }}
        >
          <Skeleton variant="text" sx={{ width: '100px', height: '35px' }} />
          {Array.from(new Array(3)).map((item: any, index) => (
            <Box
              key={index + ' '}
              sx={{
                display: 'flex',
                gap: '10px',
                alignItems: 'center',
                padding: '10px 0'
              }}
            >
              <Skeleton variant="circular" width={40} height={40} />
              <Box>
                <Skeleton
                  variant="text"
                  sx={{ width: '400px', height: '25px' }}
                />
                <Skeleton
                  variant="text"
                  sx={{ width: '300px', height: '25px' }}
                />
              </Box>
            </Box>
          ))}
        </Box>
      ) : (
        <>
          <Box
            className={classes.root}
            sx={{ backgroundColor: 'background.primary' }}
          >
            <Typography className={classes.titleBlock}>
              Giới thiệu về nhóm này
            </Typography>
            <Divider />
            <List>
              {groupInfor?.body && (
                <ListItem>
                  <ListItemText
                    primary={
                      <React.Fragment>
                        {isJsonString(groupInfor.body) ? (
                          <pre
                            style={{
                              fontFamily:
                                '"Roboto", "Helvetica", "Arial", sans-serif'
                            }}
                          >
                            {JSON.parse(groupInfor.body)}
                          </pre>
                        ) : REGEX.test(groupInfor.body) ? (
                          <div>{parse(groupInfor.body)}</div>
                        ) : (
                          <p>{groupInfor.body}</p>
                        )}
                      </React.Fragment>
                    }
                  />
                </ListItem>
              )}
              {renderTypeGroup(groupInfor.is_private)}
              {renderHideGroup(groupInfor.is_visible)}
              {wrapComponent(
                'fas fa-clock',
                'Lịch sử',
                `Đã tạo nhóm vào ${formatDateTimeToStringDateTime(
                  groupInfor.created_at,
                  false
                )}`
              )}
            </List>
          </Box>
          {groupInfor?.description && (
            <Box
              className={classes.root}
              sx={{ backgroundColor: 'background.primary' }}
            >
              <Typography className={classes.titleBlock}>Mô tả nhóm</Typography>
              <Divider />
              <Typography
                style={{ marginTop: 10 }}
                className={classes.subTitle}
              >
                {renderDescription()}
              </Typography>
            </Box>
          )}

          <Box
            className={classes.root}
            sx={{ backgroundColor: 'background.primary' }}
          >
            <Typography className={classes.titleBlock}>
              Quy tắc nhóm của quản trị viên
            </Typography>
            <Divider />
            <RuleBlock />
          </Box>
        </>
      )}
    </div>
  );
}

export default Index;
