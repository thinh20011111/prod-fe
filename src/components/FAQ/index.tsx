import React, { useState } from 'react';
import {
  Typography,
  List,
  ListItemButton,
  ListItemText,
  Collapse,
  ListItem,
  Button,
  Menu,
  MenuItem,
  IconButton,
  Box,
  Divider
} from '@mui/material';
import { makeStyles } from '@mui/styles';
import { boxShadow, buttonColor, buttonStyle } from 'src/constants/styles';
import { useMatchMedia } from 'src/common/useMatchMedia';
import ListButton from 'src/components/List/ListButton';
import ButtonCustom from 'src/components/Button/Button';
import Location from 'src/components/SocialFieldUpdate/location';
import StickyBox from 'react-sticky-box';
import ExpandMore from '@mui/icons-material/ExpandMore';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import DialogConfirmDelete from 'src/components/Dialog/DialogConfirmDelete';
import DialogCreateUpdateFaq from 'src/components/Dialog/DialogCreateUpdateFaq';
import MoreHorizIcon from '@mui/icons-material/MoreHoriz';
import { useHistory, useRouteMatch } from 'react-router-dom';
import { PATHS } from 'src/constants/paths';
import DialogViewGuestEvent from 'src/components/Dialog/DialogViewGuest';
const useStyles = makeStyles((theme: any) => ({
  root: {
    display: 'flex',
    justifyContent: 'center'
  },
  typography: {
    padding: '8px 12px 6px',
    fontWeight: 'bold'
  },
  divCreateFaq: {
    backgroundColor: theme.palette.background.primary,
    ...boxShadow,
    borderRadius: 10,
    width: '100%',
    padding: 15,
    margin: 6
  },
  divFlex: {
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between'
  },
  paperMenu: {
    boxShadow:
      'rgb(255, 255, 255) 0px 0px 0px 0px, rgba(0,0,0,0.05) 0px 0px 0px 1px, rgba(0,0,0,0.1) 0px 10px 15px -3px, rgba(0,0,0,0.05) 0px 4px 6px -2px'
  },
  textFaq: {
    textAlign: 'justify',
    wordBreak: 'break-word',
    whiteSpace: 'pre-wrap',
    overflow: 'hidden'
  },
  titleFaq: {
    fontSize: '17px !important'
  },
  boxFaq: {
    backgroundColor: theme.palette.mode === 'dark' ? '#242526' : '#fff',
    margin: '5px 7px 10px 0px',
    padding: '8px',
    width: 'calc(100% - 48px)'
  },
  deviderFaq: {
    '&:last-child': {
      border: 'none !important'
    }
  },
  listButton: {
    '&:hover': {
      borderRadius: '10px !important'
    }
  }
}));

const FAQ = (props: any) => {
  const classes = useStyles();
  const {
    data,
    renderAddInfoCourse,
    listUserSuggest,
    listGroup,
    listFaq,
    faqSelected,
    setFaqSelected,
    setOpenDialogShareToGroup,
    setShareTo,
    openDialogDelete,
    setOpenDialogDelete,
    openDialogCreateFaq,
    setOpenDialogCreateFaq,
    fetchListFaq,
    handleDeleteFaq,
    handleCreateUpdate,
    handleClose,
    relationship,
    isLoadingFaq
  } = props;
  const isButtonResolution = useMatchMedia('(min-width:1247px)', true);
  const [openDialogViewGuest, setOpenDialogViewGuest] =
    useState<boolean>(false);
  const [openFaq, setOpenFaq] = useState<any>([]);
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const [selectFaq, setSelectFaq] = React.useState<any>('');
  const history = useHistory();
  const match: any = useRouteMatch();
  const handleCloseMenu = () => {
    setAnchorEl(null);
  };

  const renderGroupSuggest = () => {
    return (
      <Box
        sx={{
          backgroundColor: 'background.primary',
          borderRadius: '10px',
          margin: '6px',
          padding: '0px 8px 8px 8px',
          width: '100%'
        }}
      >
        <div
          style={{
            width: '100%',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}
        >
          <Typography className={classes.typography} variant="h6">
            <b>Chia sẻ với nhóm</b>
          </Typography>
          <Typography
            variant="body1"
            sx={{
              color: buttonColor.backgroundColor,
              cursor: 'pointer',
              '&:hover': {
                textDecoration: 'underline'
              }
            }}
            onClick={() => {
              setShareTo('group');
              setOpenDialogShareToGroup(true);
            }}
          >
            Xem tất cả
          </Typography>
        </div>
        <div style={{ padding: '0px 6px' }}>
          <ListButton
            item={listGroup.filter((el: any, index: any) => index < 3 && el)}
            styleTitle={{
              display: '-webkit-box',
              wordBreak: 'break-word',
              WebkitLineClamp: 1
            }}
            typeAction={'action'}
          />
        </div>
      </Box>
    );
  };

  const handleClick = item => {
    if (openFaq?.find(el => el === item.id)) {
      setOpenFaq(openFaq?.filter(el => el !== item.id));
    } else {
      setOpenFaq(prev => [...prev, item.id]);
    }
  };

  const handleClickMore = (event: any) => {
    setAnchorEl(event.currentTarget);
    return;
  };

  const renderFaq = () => {
    return (
      <>
        <div className={classes.divCreateFaq}>
          <div className={classes.divFlex}>
            <Typography variant="h6" className={classes.titleFaq}>
              Câu hỏi thường gặp
            </Typography>
            {relationship && (
              <Button
                onClick={() => setOpenDialogCreateFaq(true)}
                sx={{ ...buttonStyle, textTransform: 'none' }}
              >
                Tạo câu hỏi
              </Button>
            )}
          </div>
          {!listFaq?.length && <Typography>Chưa có câu hỏi nào!</Typography>}
        </div>
        {listFaq?.length ? (
          <Box
            sx={{
              backgroundColor: 'background.primary',
              margin: '6px',
              borderRadius: '10px',
              padding: '8px',
              width: '100%'
            }}
          >
            {listFaq?.map((item: any, index) => (
              <>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: relationship
                      ? 'space-between'
                      : 'flex-start',
                    alignItems: 'center'
                  }}
                  key={item?.id}
                >
                  <Box
                    className={classes.boxFaq}
                    sx={{ flexGrow: relationship ? 0 : 1 }}
                  >
                    <List key={item?.id} disablePadding>
                      <ListItem disablePadding>
                        <ListItemButton
                          onClick={() => handleClick(item)}
                          className={classes.listButton}
                          sx={{
                            width: '100%',
                            alignContent: 'center',
                            display: 'flex'
                          }}
                        >
                          <ListItemText
                            primary={index + 1 + '.' + item?.question}
                            sx={{
                              '.MuiListItemText-primary': {
                                fontWeight: 500,
                                fontSize: '15px',
                                overflow: 'hidden',
                                whiteSpace: 'normal',
                                wordWrap: 'break-word'
                              }
                            }}
                          />

                          {openFaq?.find(el => el === item?.id) ? (
                            <ExpandMore />
                          ) : (
                            <ChevronRightIcon />
                          )}
                        </ListItemButton>
                      </ListItem>

                      <Collapse
                        in={openFaq?.find(el => el === item?.id)}
                        timeout="auto"
                        unmountOnExit
                      >
                        <List component="div" disablePadding>
                          <ListItem sx={{ padding: '0px', pl: 2 }}>
                            <ListItemText
                              className={classes.textFaq}
                              sx={{
                                '.MuiListItemText-primary': {
                                  fontSize: '13px',
                                  padding: '0px'
                                }
                              }}
                              primary={item?.answer}
                            />
                          </ListItem>
                        </List>
                      </Collapse>
                    </List>
                  </Box>
                  {relationship && (
                    <IconButton
                      style={{
                        backgroundColor: 'rgb(0 0 0 / 4%)',
                        height: '40px',
                        width: '40px'
                      }}
                      onClick={e => {
                        handleClickMore(e);
                        setSelectFaq(item);
                      }}
                    >
                      <MoreHorizIcon />
                    </IconButton>
                  )}
                </div>
                <Divider className={classes.deviderFaq} />
              </>
            ))}
          </Box>
        ) : null}
      </>
    );
  };

  const renderGuest = () => {
    return (
      <Box
        sx={{
          backgroundColor: 'background.primary',
          margin: '6px',
          borderRadius: '10px',
          padding: '0px 8px 8px 8px',
          width: '100%'
        }}
      >
        {match.path === PATHS.GROW_DETAIL && (
          <>
            <div
              style={{
                width: '100%',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}
            >
              <Typography className={classes.typography} variant="h6">
                <b>Khách mời</b>
              </Typography>
              <Typography
                variant="body1"
                sx={{
                  color: buttonColor.backgroundColor,
                  cursor: 'pointer',
                  '&:hover': {
                    textDecoration: 'underline'
                  }
                }}
                onClick={() => setOpenDialogViewGuest(true)}
              >
                Xem tất cả
              </Typography>
            </div>
            <div
              style={{
                width: '100%',
                display: 'flex',
                justifyContent: 'space-between'
              }}
            >
              <div
                style={{
                  width: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                <Typography sx={{ fontSize: 19, fontWeight: 'bold' }}>
                  {data.backers_count}
                </Typography>
                <Typography sx={{ color: '#717171', fontSize: 14 }}>
                  ỦNG HỘ
                </Typography>
              </div>
              <div
                style={{
                  width: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                <Typography sx={{ fontSize: 19, fontWeight: 'bold' }}>
                  {data.followers_count}
                </Typography>
                <Typography sx={{ color: '#717171', fontSize: 14 }}>
                  QUAN TÂM
                </Typography>
              </div>
            </div>
          </>
        )}
        <div style={{ width: '100%' }}>
          <Typography className={classes.typography} variant="h6">
            <b>Đi cùng bạn bè</b>
          </Typography>
          <div style={{ padding: '0px 6px' }}>
            <ListButton
              item={listUserSuggest.filter(
                (el: any, index: any) => index < 3 && el
              )}
            />
            <ButtonCustom
              label="Nhắn tin cho bạn bè"
              action={() => {
                history.push(`/messages/`);
              }}
            />
          </div>
        </div>
      </Box>
    );
  };

  const renderLocationGrow = (location: any) => {
    return (
      <Box
        sx={{
          backgroundColor: 'background.primary',
          margin: '6px',
          borderRadius: '10px',
          padding: '0px 8px 8px 8px',
          width: '100%'
        }}
      >
        <div
          style={{
            width: '100%',
            alignItems: 'center'
          }}
        >
          <Typography
            style={{
              padding: '8px 12px 6px',
              fontWeight: 'bold'
            }}
            variant="h6"
          >
            <b>Địa điểm</b>
          </Typography>
          <div
            style={{
              width: '100%',
              display: 'flex',
              justifyContent: 'center',
              padding: '20px',
              border: '1px solid #ced4da',
              borderRadius: '8px',
              flexDirection: 'column'
            }}
          >
            <Location
              locationSelected={location}
              draggable={false}
              IsShowButtonClickMyLocation={false}
            />
          </div>
        </div>
        <Box
          sx={{
            display: 'flex',
            marginTop: '10px',
            color: 'black'
          }}
        >
          <Typography
            sx={{
              fontSize: 15,
              color: '#65676b',
              padding: '8px'
            }}
          >
            {/* {`Địa chỉ: ${growInfo.address}`} */}
          </Typography>
        </Box>
      </Box>
    );
  };

  const listMoreAction = [
    {
      id: 1,
      value: 'Chỉnh sửa FAQ',
      action: () => {
        setOpenDialogCreateFaq(true);
        handleCloseMenu();
      }
    },
    {
      id: 2,
      value: 'Xóa câu hỏi',
      action: () => {
        setOpenDialogDelete(true);
        handleCloseMenu();
      }
    }
  ];

  return (
    <div className={classes.root}>
      <div
        style={{
          width: '100%',
          padding: '22px 0px',
          display: 'flex',
          alignItems: 'start'
        }}
      >
        {!isButtonResolution ? (
          <div style={{ width: '100%' }}>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              {data?.info?.course_relationships?.host_course
                ? renderAddInfoCourse && renderAddInfoCourse()
                : null}
              {renderFaq()}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              {renderGuest()}
              {!relationship &&
                data?.location &&
                renderLocationGrow(data?.location)}
              {renderGroupSuggest()}
            </div>
          </div>
        ) : (
          <div
            style={{
              width: '100%',
              display: 'flex',
              justifyContent: 'space-between'
            }}
          >
            <div
              style={{ display: 'flex', flexDirection: 'column', width: '60%' }}
            >
              {renderFaq()}
            </div>
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                width: '39%'
              }}
            >
              <div style={{ position: 'relative' }}>
                <StickyBox offsetTop={70} offsetBottom={20}>
                  {data?.info?.course_relationships?.host_course
                    ? renderAddInfoCourse && renderAddInfoCourse()
                    : null}
                  {data?.info?.status === 'approved' ||
                  data?.status === 'approved'
                    ? renderGuest()
                    : null}
                  {!relationship &&
                    data?.location &&
                    renderLocationGrow(data?.location)}
                  {data?.info?.status === 'approved' ||
                  data?.status === 'approved'
                    ? renderGroupSuggest()
                    : null}
                </StickyBox>
              </div>
            </div>
          </div>
        )}
      </div>
      <Menu
        classes={{ paper: classes.paperMenu }}
        id="simple-menu"
        anchorEl={anchorEl}
        keepMounted
        open={Boolean(anchorEl)}
        onClose={handleCloseMenu}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'right'
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'right'
        }}
      >
        {listMoreAction?.map((item: any) => (
          <MenuItem
            key={item.id}
            onClick={() => {
              item.action();
              setFaqSelected(selectFaq);
            }}
          >
            <Typography variant="body1">{item.value}</Typography>
          </MenuItem>
        ))}
      </Menu>

      <DialogCreateUpdateFaq
        faqSelected={faqSelected}
        setFaqSelected={setFaqSelected}
        open={openDialogCreateFaq}
        setOpen={setOpenDialogCreateFaq}
        handleCreateUpdate={handleCreateUpdate}
        isLoadingFaq={isLoadingFaq}
        data={data}
        fetchListFaq={fetchListFaq}
      />

      <DialogConfirmDelete
        open={openDialogDelete}
        handleClose={handleClose}
        title="Xóa câu hỏi thường gặp"
        text="Bạn có chắc chắn muốn xóa quy tắc này không? Nếu xóa thì bạn không thể hoàn tác nữa."
        loading={isLoadingFaq}
        action={handleDeleteFaq}
      />

      {openDialogViewGuest && data?.id && (
        <DialogViewGuestEvent
          open={openDialogViewGuest}
          setOpen={setOpenDialogViewGuest}
          growId={data?.id}
        />
      )}
    </div>
  );
};

export default FAQ;
