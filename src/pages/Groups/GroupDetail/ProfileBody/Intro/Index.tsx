import React, { useState } from 'react';
import { makeStyles, createStyles } from '@mui/styles';
import {
  Theme,
  List,
  ListItem,
  ListItemText,
  Typography,
  Chip,
  ListItemIcon,
  Box,
  Skeleton,
  Grid
} from '@mui/material';
import { useSelector } from 'react-redux';
import parse from 'html-react-parser';
import { REGEX } from 'src/constants/regex';
import { GROUP_TYPE } from 'src/constants/groupType';
import { isJsonString } from 'src/apis/common';
import { formatDateTimeToStringDateTime } from 'src/common/string';
import { boxShadow } from 'src/constants/styles';
import { getPostMediaApi } from 'src/apis/socialPost.api';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import { useHistory, useRouteMatch } from 'react-router-dom';
import DialogPreviewMedia from 'src/components/Dialog/DialogPreviewMedia';

const useStyles = makeStyles(
  (theme: Theme) =>
    createStyles({
      root: {
        padding: '8px 12px',
        borderRadius: 10,
        // position: 'sticky',
        top: 10
      },
      typography: {
        margin: 10,
        marginBottom: 0,
        fontWeight: 'bold'
      },
      listItem: {
        padding: '8px 8px 8px 0px !important',
        alignItems: 'baseline !important',
        '& .MuiListItemSecondaryAction-root': {
          display: 'flex',
          position: 'relative',
          flexWrap: 'wrap',
          transform: 'initial',
          marginLeft: '40px',
          gap: '10px'
        }
      },
      title: {
        fontSize: '17px !important',
        fontWeight: '500 !important'
      },
      subTitle: {
        fontWeight: '15px !important',
        color: '#65676b'
      },
      itemIcon: {
        minWidth: '28px !important'
      },
      styleImg: {
        width: '200px',
        height: '200px',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        cursor: 'pointer',
        marginTop: 6
      },
      styleVideo: {
        width: '200px',
        height: '200px',
        objectFit: 'cover',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        cursor: 'pointer',
        marginTop: 6
      }
    }),
  { index: 1 }
);

function Index(props) {
  const { type, mediaFiles, isDesktopResolution, isLoadingFile } = props;
  const classes = useStyles();
  const history = useHistory();
  const [open, setOpen] = React.useState(false);
  const [mediaSelected, setMediaSelected] = React.useState<any>(null);
  const [indexMedia, setIndexMedia] = React.useState(0);
  const [postMedia, setPostMedia] = React.useState<any>(null);
  const group = useSelector((state: any) =>
    type === 'preview'
      ? state?.groupReducer?.groupPreview
      : state?.groupReducer?.groupSelected
  );
  const isLoading = useSelector((state: any) => state?.groupReducer.isLoading);
  const renderBorderRadius = index => {
    if (index === 0) {
      return '6px 0 0 0';
    } else if (index === 1) {
      return '0 6px 0 0';
    } else if (index === 2) {
      return '0 0 0 6px';
    } else {
      return '0 0 6px 0';
    }
  };
  const getPostMediaDetail = async () => {
    let res = await getPostMediaApi(mediaSelected);
    if (res.status === 200) {
      setPostMedia(res.data);
    }
  };

  React.useEffect(() => {
    if (mediaSelected) {
      setOpen(true);

      getPostMediaDetail();
    }
  }, [mediaSelected]);
  const wrapComponent = (icon, primaryText, secondaryText) => {
    return (
      <ListItem className={classes.listItem}>
        <ListItemIcon className={classes.itemIcon}>
          <i style={{ color: '#8C939D' }} className={icon}></i>
        </ListItemIcon>
        <ListItemText
          primary={
            <Typography className={classes.title}>{primaryText}</Typography>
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
    switch (type) {
      case GROUP_TYPE.closeGroup:
      case GROUP_TYPE.secretGroup: {
        return wrapComponent(
          'fas fa-lock',
          'Riêng tư',
          'Chỉ thành viên mới nhìn thấy mọi người trong nhóm và những gì họ đăng '
        );
      }
      case GROUP_TYPE.openGroup: {
        return wrapComponent(
          'fas fa-globe-asia',
          'Công khai',
          'Bất kỳ ai cũng có thể nhìn mọi người trong nhóm và những gì họ đăng'
        );
      }
    }
  };

  const renderHideGroup = (type: any) => {
    let result: any = null;
    switch (type) {
      case GROUP_TYPE.closeGroup:
      case GROUP_TYPE.openGroup: {
        return wrapComponent(
          'fas fa-eye',
          'Hiển thị',
          'Ai cũng có thể tìm nhóm này'
        );
      }
      case GROUP_TYPE.secretGroup: {
        return wrapComponent(
          'fas fa-eye-slash',
          'Không hiển thị',
          'Chỉ có thành viên nhóm mới có thể tìm nhóm này'
        );
      }
    }
    return result;
  };
  const listInfo = [
    {
      title: 'Thành viên',
      icon: 'fas fa-user-friends',
      data: `${type === 'preview' ? 1 : group?.member_count} thành viên`
    },
    {
      title: 'Danh mục',
      icon: 'fab fa-buffer',
      data: group?.category?.text
    },
    {
      title: 'Ngày tạo',
      icon: 'fas fa-calendar',
      data: formatDateTimeToStringDateTime(
        type === 'preview' ? new Date() : group?.created_at,
        false
      )
    },
    type !== 'preview' && {
      title: 'Tags',
      icon: 'fas fa-tags',
      data: group?.tags?.map((el: any, index) => (
        <Chip
          key={index}
          label={
            el.length < 20
              ? el
              : `${el.substring(0, 10)}…
          `
          }
        />
      ))
    }
  ];
  return (
    <>
      <Box
        className={classes.root}
        sx={{
          ...boxShadow,
          width: isDesktopResolution ? '450px' : '100%',
          margin: isDesktopResolution ? '20px 0px 0px 20px' : '20px 0px 0px',
          backgroundColor: 'background.primary'
        }}
      >
        {isLoading && type !== 'preview' ? (
          <Box>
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
                    sx={{ width: '300px', height: '25px' }}
                  />
                  <Skeleton
                    variant="text"
                    sx={{ width: '210px', height: '25px' }}
                  />
                </Box>
              </Box>
            ))}
          </Box>
        ) : (
          <>
            <Typography className={classes.typography} variant="h6">
              Giới thiệu
            </Typography>
            <List sx={{ padding: 0 }}>
              {group?.body ? (
                <ListItem className={classes.listItem}>
                  <ListItemText
                    primary={
                      <React.Fragment>
                        {isJsonString(group.body) ? (
                          <pre
                            style={{
                              fontFamily:
                                '"Roboto", "Helvetica", "Arial", sans-serif'
                            }}
                          >
                            {JSON.parse(group.body)}
                          </pre>
                        ) : REGEX.test(group.body) ? (
                          <div>{parse(group.body)}</div>
                        ) : (
                          <p>{group.body}</p>
                        )}
                      </React.Fragment>
                    }
                  />
                </ListItem>
              ) : null}
              {renderTypeGroup(
                group.is_private ? GROUP_TYPE.closeGroup : GROUP_TYPE.openGroup
              )}
              {renderHideGroup(
                group.is_visible ? GROUP_TYPE.openGroup : GROUP_TYPE.secretGroup
              )}
              {listInfo?.map((item: any, index) => (
                <ListItem
                  key={index}
                  className={classes.listItem}
                  secondaryAction={item.data}
                >
                  <ListItemIcon className={classes.itemIcon}>
                    <i style={{ color: '#8C939D' }} className={item.icon}></i>
                  </ListItemIcon>
                  <ListItemText
                    sx={{ minWidth: 'initial' }}
                    primary={
                      <Typography className={classes.title}>
                        {item.title}
                      </Typography>
                    }
                  />
                </ListItem>
              ))}

              {group?.location ? (
                <ListItem className={classes.listItem}>
                  <i style={{}} className="fas fa-map-marker-alt"></i>
                  <ListItemText secondary={group?.location} />
                </ListItem>
              ) : null}
            </List>
          </>
        )}
      </Box>
      {isLoadingFile ? (
        <Box
          className={classes.root}
          sx={{
            ...boxShadow,
            width: isDesktopResolution ? '450px' : '100%',
            margin: isDesktopResolution ? '20px 0px 0px 20px' : '20px 0px 0px',
            backgroundColor: 'background.primary'
          }}
        >
          <Skeleton variant="text" sx={{ width: '100px', height: '35px' }} />
          <List
            style={{
              padding: 0,
              display: 'flex',
              flexWrap: 'wrap',
              width: '100%'
            }}
          >
            {Array.from(new Array(4)).map((item: any, index) => (
              <div style={{ padding: '0px 6px 6px 0' }} key={index}>
                <Skeleton
                  variant="rectangular"
                  sx={{
                    width: '200px',
                    height: '200px',
                    borderRadius: renderBorderRadius(index)
                  }}
                />
              </div>
            ))}
          </List>
        </Box>
      ) : (type !== 'preview' &&
          mediaFiles !== undefined &&
          mediaFiles.length > 0 &&
          !group.is_private) ||
        (group.group_relationship?.member && group.is_private) ? (
        <>
          <Box
            className={classes.root}
            sx={{
              ...boxShadow,
              width: isDesktopResolution ? '450px' : '100%',
              margin: isDesktopResolution
                ? '20px 0px 0px 20px'
                : '20px 0px 0px',
              backgroundColor: 'background.primary'
            }}
          >
            <Typography className={classes.typography} variant="h6">
              File phương tiện mới chia sẻ
            </Typography>
            <List
              style={{
                padding: 0,
                display: 'flex',
                flexWrap: 'wrap',
                width: '100%'
              }}
            >
              {mediaFiles?.map((item: any, index) => (
                <div
                  key={index}
                  style={{ padding: '0px 4px 2px 4px' }}
                  onClick={() => {
                    setOpen(true);
                    setMediaSelected(item.id);
                    setIndexMedia(index);
                  }}
                >
                  {item.type === 'image' ? (
                    <div
                      className={classes.styleImg}
                      style={{
                        borderRadius: renderBorderRadius(index),
                        backgroundImage: `url(${item.url})`
                      }}
                    ></div>
                  ) : (
                    <div
                      className={classes.styleVideo}
                      style={{
                        borderRadius: renderBorderRadius(index),
                        backgroundImage: `url(${item.preview_url})`
                      }}
                    />
                  )}
                </div>
              ))}
            </List>
            <ButtonInherit
              action={() => {
                history.push(
                  `/group/${group?.username ?? group.id}/file/photos`
                );
              }}
              label={'Xem tất cả'}
              style={{
                width: '100%',
                height: '30px',
                fontSize: 14,
                marginTop: '10px'
              }}
            />
          </Box>
          {open && mediaSelected && (
            <DialogPreviewMedia
              open={open}
              setOpen={setOpen}
              indexMedia={indexMedia}
              post={{
                media_attachments: mediaFiles
              }}
              setIndexMedia={setIndexMedia}
              setMediaSelected={setMediaSelected}
              postMedia={postMedia}
              setPostMedia={setPostMedia}
            />
          )}
        </>
      ) : null}
    </>
  );
}

export default Index;
