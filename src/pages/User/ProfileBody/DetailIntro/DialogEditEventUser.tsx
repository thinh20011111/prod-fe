import {
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Theme,
  Typography
} from '@mui/material';
import { makeStyles } from '@mui/styles';
import * as React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useHistory } from 'react-router-dom';
import { deleteLifeEventAccount } from 'src/apis/socialUser';
import CUPost from 'src/components/CUPost';
import DialogEventLife from 'src/components/Dialog/DialogEventLife/DialogEventLife';
import MenuAction from 'src/components/Menu';
import { PATHS } from 'src/constants/paths';
import { buttonColor } from 'src/constants/styles';
import { getListLifeEventsRes } from 'src/store/action/socialUserAction';

const useStyles = makeStyles((theme: Theme) => ({
  title: {
    fontWeight: '500 !important',
    fontSize: '17px !important'
  },

  wrapAddAction: {
    display: 'flex',
    color: buttonColor.backgroundColor,
    alignItems: 'center',
    padding: '10px 0px !important',
    '&:hover': {
      cursor: 'pointer'
    }
  },
  iconButton: {
    paddingLeft: '10px',
    '&:hover': {
      cursor: 'pointer'
    },
    '& i': {
      color: '#65676b'
    }
  },
  lineClamp: {
    display: '-webkit-box',
    WebkitLineClamp: '3',
    WebkitBoxOrient: 'vertical',
    overflow: 'hidden',
    wordBreak: 'break-all'
  }
}));

export default function FolderList(props) {
  const { userInfo, listInfoOverview } = props;
  const classes = useStyles();
  const history = useHistory();
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const [openPopper, setOpenPopper] = React.useState(false);
  const [openDialogLifeEvent, setOpenDialogLifeEvent] = React.useState(false);
  const [lifeEvent, setLifeEvent] = React.useState<any>();
  const [files, setFiles] = React.useState<any>([]);
  const [openCUPost, setOpenCUPost] = React.useState(false);
  const [post, setPost] = React.useState<any>();
  const [type, setType] = React.useState<any>('header-post');
  const [userSelected, setUserSelected] = React.useState<any>();
  const [eventLife, setEventLife] = React.useState<any>(null);
  const meInfo = useSelector((state: any) => state?.meReducer.info);
  const dispatch = useDispatch();

  const handleClickMenu = (event: any, partner: any, type = null) => {
    setAnchorEl(event.currentTarget);
    setOpenPopper(true);
  };

  const handleCloseMenu = () => {
    setAnchorEl(null);
  };

  const handleDeleteLifeEvents = async () => {
    let res = await deleteLifeEventAccount(
      userInfo?.id,
      userSelected?.life_event.id
    );
    if (res.status === 200) {
      dispatch(getListLifeEventsRes(userInfo));
    }
  };
  let listMoreAction = [
    {
      key: '',
      icon: 'fa-light fa-star',
      label: 'Xem sự kiện trong đời',
      action: () => {
        history.push(
          `/${meInfo?.username ? meInfo?.username : meInfo?.id}/posts/${
            userSelected?.id
          }`
        );
        handleCloseMenu();
      }
    },
    {
      key: '',
      icon: 'fa-light fa-trash-can',
      label: 'Xóa sự kiện trong đời',
      action: () => {
        handleDeleteLifeEvents();
        handleCloseMenu();
      }
    }
  ];

  // const renderButton = () => {
  //   return (
  //     <>
  //       <div
  //         onClick={() => setOpenDialogLifeEvent(true)}
  //         className={classes.wrapAddAction}
  //       >
  //         <i
  //           style={{
  //             borderRadius: '50%',
  //             border: `1px solid ${buttonColor.backgroundColor}`,
  //             width: 30,
  //             height: 30,
  //             display: 'flex',
  //             alignItems: 'center',
  //             justifyContent: 'center',
  //             marginLeft: 5
  //           }}
  //           className="fa-solid fa-plus"
  //         ></i>{' '}
  //         &nbsp;
  //         <Typography style={{ fontWeight: 500, marginLeft: 5 }}>
  //           Thêm thông tin mới 22222
  //         </Typography>
  //       </div>
  //     </>
  //   );
  // };

  const renderCommonAttr = (icon: any, el: any = null, type: any) => {
    return type === 'noContent' && userInfo?.id === meInfo?.id ? null : (
      <ListItem
        style={{
          display: 'flex',
          alignItems: 'center',
          padding: '0px',
          marginTop: 10,
          justifyContent: 'space-between'
        }}
      >
        <div style={{ display: 'flex' }}>
          <ListItemIcon style={{ minWidth: 40 }}>
            <i
              style={{
                display: 'flex',
                alignItems: 'center',
                width: 40,
                color: '#727B87'
              }}
              className={icon}
            ></i>
          </ListItemIcon>
          <ListItemText
            primary={
              type === 'hasContent' ? (
                <div>
                  <Typography className={classes.lineClamp}>
                    {el?.life_event?.name
                      ? el?.life_event?.name
                      : el?.life_event?.life_event_category?.name}
                    <span style={{ fontWeight: 600 }}>
                      {el?.life_event?.place?.name
                        ? el?.life_event?.place?.name
                        : null}
                      {el?.life_event?.company || el?.life_event?.place?.title
                        ? el?.life_event?.company?.length > 60 ||
                          el?.life_event?.place?.title?.length > 60
                          ? ` tại ${(
                              el?.life_event?.company ??
                              el?.life_event?.place?.title
                            )?.slice(0, 60)}...`
                          : ` tại ${
                              el?.life_event?.company ??
                              el?.life_event?.place?.title
                            }`
                        : el?.life_event?.partner
                        ? ` với ${el?.life_event?.partner?.display_name}`
                        : null}
                    </span>
                  </Typography>
                  <Typography style={{ fontSize: 12 }}>
                    {el?.life_event?.start_date}
                  </Typography>
                </div>
              ) : (
                <div>
                  <Typography>Chưa có thông tin</Typography>
                </div>
              )
            }
          />
        </div>
        {userInfo?.id === meInfo?.id ? (
          <div
            style={{ alignItems: 'center' }}
            className={classes.iconButton}
            onClick={e => {
              handleClickMenu(e, el);
              setUserSelected(el);
            }}
          >
            <i className="fa-solid fa-ellipsis"></i>
          </div>
        ) : null}
      </ListItem>
    );
  };
  const renderBody = (item: any, title: any, icon: any, data: any) => {
    return (
      <>
        <React.Fragment>
          {/* {userInfo.id === meInfo.id && renderButton()} */}
          <Typography style={{ fontWeight: 500, fontSize: 17 }}>
            {!isNaN(title) ? title : ''}
          </Typography>
          {data?.length > 0 ? (
            <List sx={{ width: '100%', paddingTop: 0 }}>
              {data.map((el: any, index) =>
                renderCommonAttr(icon, el, 'hasContent')
              )}
            </List>
          ) : (
            <List sx={{ width: '100%', paddingTop: 0 }}>
              {renderCommonAttr(icon, null, 'noContent')}
            </List>
          )}
        </React.Fragment>
      </>
    );
  };
  return (
    <>
      <List sx={{ width: '100%' }}>
        {listInfoOverview?.map((item: any) =>
          renderBody(item, item.title, item.icon, item.data)
        )}
        {anchorEl && (
          <MenuAction
            anchorEl={anchorEl}
            openPopper={openPopper}
            setOpenPopper={setOpenPopper}
            handleCloseMenu={handleCloseMenu}
            listMenu={listMoreAction}
          />
        )}
        {/* {openDialogLifeEvent && (
          <DialogEventLife
            open={openDialogLifeEvent}
            handleClose={() => {
              setOpenDialogLifeEvent(false);
              setType('header-post');
              setOpenCUPost(false);
            }}
            setOpenCUPost={setOpenCUPost}
            files={files}
            setFiles={setFiles}
            setLifeEvent={setLifeEvent}
            eventLife={eventLife}
            setEventLife={setEventLife}
          />
        )}
        {type !== 'edit' ? (
          <CUPost
            type="header-post"
            openCUPost={openCUPost}
            setOpenCUPost={setOpenCUPost}
            handleFinal={() => {
              history.push(PATHS.HOME);
              setOpenCUPost(false);
            }}
            newFiles={files}
            newLifeEvent={lifeEvent}
          />
        ) : (
          <CUPost
            type="update"
            post={post}
            openCUPost={openCUPost}
            setOpenCUPost={setOpenCUPost}
            handleFinal={() => {
              history.push(PATHS.HOME);
              setOpenCUPost(false);
            }}
          />
        )} */}
      </List>
    </>
  );
}
