import { Typography } from '@mui/material';
import { makeStyles, useTheme } from '@mui/styles';
import React from 'react';
import {
  getListInvitesAuthorsMusic,
  respondInvite
} from 'src/apis/SocialMusic.api';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import { default as SnackbarNotification } from 'src/components/Snackbar/SnackbarSocial';
import { buttonColor, buttonColorHover } from 'src/constants/styles';
import { handleTimeShow } from 'src/helpers/string';
import LoadingMPH from '../MusicComponent/LoadingMPH';
import { useHistory } from 'react-router-dom';

const useStyles = makeStyles((theme: any) => ({
  rootInvite: {
    display: 'flex',
    alignItems: 'center',
    width: '100%',
    height: '100%'
  },
  imageList: {
    width: '100px',
    height: '100px',
    objectFit: 'cover',
    borderRadius: '4px'
  },
  boxItem: {
    paddingLeft: '12px',
    height: '100px',
    width: '100%',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    cursor: 'pointer'
  },
  text: {
    fontWeight: '300 !important',
    fontSize: '13px !important',
    lineHeight: '1rem',
    display: '-webkit-box',
    overflow: 'hidden',
    WebkitLineClamp: 1,
    WebkitBoxOrient: 'vertical'
  },
  boxAction: {
    display: 'flex',
    justifyContent: 'end',
    alignItems: 'center',
    width: '300px',
    height: '100%'
  },
  lineClamp: {
    display: '-webkit-box',
    WebkitLineClamp: '1',
    WebkitBoxOrient: 'vertical',
    overflow: 'hidden',
    overflowWrap: 'break-word'
  }
}));

export default function Invite() {
  const classes = useStyles();
  const [listInvite, setListInvite] = React.useState<any>([]);
  const [isLoading, setIsLoading] = React.useState<boolean>(false);
  const [itemSelected, setItemSelected] = React.useState<any>(null);
  const [isLoadingConfirm, setIsLoadingConfirm] =
    React.useState<boolean>(false);
  const [isLoadingButton, setIsLoadingButton] = React.useState<boolean>(false);
  const [noti, setNoti] = React.useState<any>({
    code: 200,
    message: ''
  });
  const theme: any = useTheme();
  const [openSnackbar, setOpenSnackbar] = React.useState<boolean>(false);
  const history = useHistory();

  const getListInvite = async () => {
    try {
      setIsLoading(true);
      let res: any = await getListInvitesAuthorsMusic();
      if (res.status === 200) {
        setListInvite(res.data.data);
        setIsLoading(false);
      }
    } catch (error) {
      console.log(error);
      setIsLoading(false);
    }
  };
  const confirmInvite = async (id: any, type: any, name: any) => {
    try {
      setIsLoadingConfirm(true);
      let res = await respondInvite(id, {
        status: type
      });
      if (res.status === 200) {
        if (type === 'approved') {
          setIsLoadingConfirm(false);
        } else {
          setIsLoadingButton(false);
        }
        setOpenSnackbar(true);
        setNoti({
          code: 200,
          message:
            type === 'approved'
              ? `Bạn đã là tác giả bài hát ${name}`
              : 'Từ chối làm tác giả thành công!'
        });
        setListInvite(prev => prev.filter(el => el.music.id !== id));
        setIsLoadingConfirm(false);
      }
    } catch (error) {
      setOpenSnackbar(true);
      setNoti({
        code: 400,
        message: 'Từ chối làm tác giả thất bại!'
      });
      setIsLoadingConfirm(false);
    }
  };
  React.useEffect(() => {
    getListInvite();
  }, []);

  return (
    <div
      style={{
        backgroundColor: theme.palette.mode === 'dark' ? 'unset' : '#fff',
        boxShadow: 'rgba(0, 0, 0, 0.2) 0px 1px 2px',
        borderRadius: '8px',
        padding: '20px 15px',
        margin: '0px auto',
        maxWidth: '800px'
      }}
    >
      <Typography
        variant="h6"
        component="h6"
        sx={{ paddingBottom: '20px' }}
        gutterBottom
      >
        Lời mời làm tác giả
      </Typography>
      <div>
        {isLoading ? (
          Array.from(Array(9).keys()).map((el: any, index: any) => (
            <LoadingMPH type="" />
          ))
        ) : listInvite.length > 0 ? (
          listInvite.map((el: any, index: any) => {
            return (
              <div className={classes.rootInvite} key={index}>
                <div
                  onClick={() => {
                    history.push(`/music_space/track/${el.music.id}`);
                  }}
                  style={{ cursor: 'pointer' }}
                >
                  <img
                    src={
                      el?.music?.banner?.preview_url ??
                      el?.music?.media?.preview_url
                    }
                    alt="preview_image"
                    className={classes.imageList}
                  />
                </div>
                <div
                  className={classes.boxItem}
                  onClick={() => {
                    history.push(`/music_space/track/${el.music.id}`);
                  }}
                >
                  <Typography
                    variant="h6"
                    sx={{
                      fontWeight: 500
                    }}
                    className={classes.lineClamp}
                  >
                    {el.music.name}
                  </Typography>
                  <Typography
                    variant="subtitle1"
                    sx={{
                      fontWeight: 300
                    }}
                  >
                    {el.music.page_owner && el.music.page_owner?.title}
                  </Typography>

                  <Typography variant="subtitle1" className={classes.text}>
                    {handleTimeShow(el.music?.banner?.created_at)}
                  </Typography>
                </div>
                <div className={classes.boxAction}>
                  <ButtonInherit
                    loading={
                      itemSelected?.id === el.music.id && isLoadingConfirm
                        ? true
                        : false
                    }
                    label="Đồng ý"
                    style={{
                      backgroundColor: buttonColor.backgroundColor,
                      '&:hover': {
                        backgroundColor: buttonColorHover.backgroundColor
                      },
                      color: '#fff',
                      width: '100px'
                    }}
                    action={() => {
                      confirmInvite(el.music.id, 'approved', el.music.name);
                      setItemSelected(el.music);
                      setIsLoadingConfirm(true);
                    }}
                  />
                  <ButtonInherit
                    loading={
                      itemSelected?.id === el.music.id && isLoadingButton
                        ? true
                        : false
                    }
                    label="Từ chối"
                    action={() => {
                      confirmInvite(el.music.id, 'rejected', el.music.name);
                      setItemSelected(el.music);
                      setIsLoadingButton(true);
                    }}
                    style={{ width: '100px' }}
                  />
                </div>
              </div>
            );
          })
        ) : (
          <div>Không có dữ liệu</div>
        )}
      </div>
      {openSnackbar && (
        <SnackbarNotification
          open={openSnackbar}
          setOpen={setOpenSnackbar}
          code={noti.code}
          message={noti.message}
        />
      )}
    </div>
  );
}
