import React from 'react';
import AvatarSocial from 'src/components/ProfileCardImage/AvatarSocial';
import { Typography, Theme, Box } from '@mui/material';
import IconButtonOptions from 'src/components/Button/IconButtonOption';
import { makeStyles } from '@mui/styles';
import { useSelector } from 'react-redux';
import { useRouteMatch } from 'react-router-dom';
const useStyles = makeStyles((theme: Theme) => ({
  root: {
    position: 'fixed',
    top: 56,
    height: 78,
    zIndex: 1001,
    // backgroundColor: '#fff',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    right: 0,
    boxShadow: '0 1px 2px rgba(0, 0, 0, 0.2)',
    animation: 'fadeIn 0.3s'
  },
  wrapAvatar: {
    display: 'flex',
    alignItems: 'center',
    maxWidth: 1200,
    justifyContent: 'space-between'
  },
  wrapAvatarTitle: {
    display: 'flex',
    alignItems: 'center',
    padding: '2px 5px',
    '&:hover': {
      cursor: 'pointer',
      backgroundColor: 'rgba(0,0,0,0.05)',
      borderRadius: 8
    }
  }
}));

const handleScroll = () => {
  document.getElementById('scroll-top')?.scrollIntoView({ behavior: 'smooth' });
};

const HeaderFixed = props => {
  const classes = useStyles();
  const match: any = useRouteMatch();
  const {
    type,
    listOtherOptions,
    listOptions,
    style,
    renderOptions,
    styleRoot
  } = props;
  const userInfor = useSelector((state: any) => state?.userReducer.infor);
  const meInfo = useSelector((state: any) => state?.meReducer?.info) || {};
  const meSelected = useSelector((state: any) => state.meReducer.info);
  const groupSelected = useSelector(
    (state: any) => state.groupReducer.groupSelected
  );
  const groupRelationShip =
    useSelector((state: any) => state.groupReducer.groupRelationShip) || {};
  const pageInfor = useSelector((state: any) => state.pageReducer.info) || {};

  return (
    <Box
      className={classes.root}
      style={style}
      sx={{
        backgroundColor: 'background.primary'
      }}
    >
      <Box
        className={classes.wrapAvatar}
        style={{
          width:
            type === 'user' && match.path.includes('friends')
              ? '80%'
              : type === 'user'
              ? '95%'
              : type === 'group' && groupRelationShip.admin
              ? '93%'
              : type === 'group'
              ? '95%'
              : '90%',
          ...styleRoot
        }}
      >
        <div onClick={handleScroll} className={classes.wrapAvatarTitle}>
          <AvatarSocial
            type="avatar"
            avatarObj={
              type === 'user'
                ? userInfor?.avatar_media ?? meInfo?.avatar_static
                : type === 'group'
                ? groupSelected?.banner
                : pageInfor?.avatar_media
            }
            noAction
            style={{
              width: 50,
              height: 50,
              margin: '0px 8px 0px 0px',
              flexShrink: 0
            }}
          />

          <Typography style={{ fontSize: 17, fontWeight: 600 }}>
            {type === 'user'
              ? userInfor?.display_name
              : type === 'group'
              ? `${groupSelected?.title.substring(0, 40)}...`
              : pageInfor?.title}
          </Typography>
        </div>
        <div style={{ display: 'flex', alignItems: 'center' }}>
          {renderOptions ? (
            renderOptions
          ) : (
            <IconButtonOptions
              icon={
                <i
                  style={{ fontSize: '16px', fontWeight: '500' }}
                  className="fa-solid fa-ellipsis"
                ></i>
              }
              openPopup={true}
              style={{ margin: '0px 0px 0px 7px' }}
              options={
                userInfor?.id === meSelected?.id
                  ? listOptions.map(options =>
                      options?.filter(option => option.show)
                    )
                  : listOtherOptions
              }
            />
          )}
        </div>
      </Box>
    </Box>
  );
};

export default HeaderFixed;
