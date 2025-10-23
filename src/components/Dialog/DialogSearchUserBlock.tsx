import CloseIcon from '@mui/icons-material/Close';
import {
  Dialog,
  DialogContent,
  DialogTitle,
  IconButton,
  Typography
} from '@mui/material';
import { styled } from '@mui/material/styles';
import { makeStyles } from '@mui/styles';
import * as React from 'react';
import { buttonColor, modalBackdrop, scrollStyle } from 'src/constants/styles';

import { useDispatch, useSelector } from 'react-redux';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import InputSearch from 'src/components/Input/SocialInput/InputSearch';
import AvatarSocial from 'src/components/ProfileCardImage/AvatarSocial';

import { addObjectBlock, getFriendUser } from 'src/apis/socialUser';

import _ from 'lodash';
import { searchPage } from 'src/apis/socialPages.api';
import { blockerUser, unBlockerUser } from 'src/store/action/socialChatAction';
import Loading from '../Loading/Loading';
const useStyles = makeStyles((theme: any) => ({
  wrapNoMedia: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: ' center',
    flexDirection: 'column',
    width: '100%',
    margin: '20px 0px'
  },
  wrapTag: {
    minHeight: 56,
    maxHeight: 150,
    borderRadius: 10,
    border: '1px solid rgba(0,0,0,0.2)',
    overflow: 'hidden auto',
    padding: 5,
    ...scrollStyle
  },
  divWrap: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 10,
    '&:hover': {
      cursor: 'pointer',
      backgroundColor: theme.palette.button.primary.hover,
      borderRadius: 10
    }
  },
  divWrapImage: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%'
  },
  wrapTagElement: {
    display: 'inline-block',

    backgroundColor: '#E7F3ff',
    width: 'fit-content',
    padding: '3px 5px',
    borderRadius: 5,
    marginRight: 5,
    marginBottom: 5
  },
  buttonClose: {
    display: 'inline',
    '&:hover': {
      cursor: 'pointer'
    }
  },
  wrapText: {
    fontSize: '15px !important',
    fontWeight: '500 !important',
    color: buttonColor.backgroundColor,
    display: 'inline'
  },
  lineClamp: {
    display: '-webkit-box',
    WebkitLineClamp: '1',
    WebkitBoxOrient: 'vertical',
    overflow: 'hidden'
  },
  boxItem: {
    display: 'flex',
    justifyContent: 'flex-start',
    alignItems: 'center'
  }
}));

export interface DialogTitleProps {
  id: string;
  children?: React.ReactNode;
  onClose: () => void;
}

const BootstrapDialog = styled(Dialog)(({ theme }) => ({
  '& .MuiDialogContent-root': {
    borderBottom: '0',
    ...scrollStyle,
    padding: '8px 16px'
  },
  '& .MuiPaper-root': {
    width: 500,
    height: 700
  },
  '& .MuiDialogTitle-root': {
    borderBottom: '1px solid rgba(0, 0, 0, 0.12)'
  }
}));

const BootstrapDialogTitle = (props: DialogTitleProps) => {
  const { children, onClose, ...other } = props;

  return (
    <DialogTitle sx={{ m: 0, p: 2 }} {...other}>
      {children}
      {onClose ? (
        <IconButton
          aria-label="close"
          onClick={onClose}
          sx={{
            position: 'absolute',
            right: 8,
            top: 8,
            color: theme => theme.palette.grey[500]
          }}
        >
          <CloseIcon />
        </IconButton>
      ) : null}
    </DialogTitle>
  );
};

interface Props {
  open: boolean;
  handleClose: any;
  listBlock: any;
  getDataBlock: any;
  item: any;
  setOpenSnackbar: React.Dispatch<React.SetStateAction<boolean>>;
  setNoti: React.Dispatch<React.SetStateAction<any>>;
}

export default function CustomizedDialogs(props: Props) {
  const {
    open,
    handleClose,
    listBlock,
    getDataBlock,
    item,
    setOpenSnackbar,
    setNoti
  } = props;
  const classes = useStyles();
  const meInfo = useSelector((state: any) => state?.meReducer.info);
  const [loading, setLoading] = React.useState(false);
  const [keyword, setKeyword] = React.useState<any>('');
  const [listBlockUser, setListBlockUser] = React.useState<any>([]);
  const listConversations = useSelector(
    (state: any) => state.socialChatReducer.listConversations
  );

  const dispatch = useDispatch();

  const handlePostUserBlock = async (type: any, userId: string) => {
    let tempParams;
    try {
      if (item.id === 'blocks') {
        tempParams = {
          account_id: userId
        };
      } else if (item.id === 'block_pages') {
        tempParams = {
          page_id: userId
        };
      } else if (item.id === 'block_messages') {
        tempParams = {
          target_account_id: userId
        };
      } else if (item.id === 'block_invitation_events') {
        tempParams = {
          target_account_id: userId
        };
      }
      let response = await addObjectBlock(type, tempParams);
      if (response.status === 200) {
        handleCloseDialogHideBlock();
        getDataBlock(type);
        if (type === 'block_messages') {
          listConversations.forEach(el => {
            if (el.userId === userId) {
              if (el.blocker === true) {
                dispatch(unBlockerUser(el._id));
              } else dispatch(blockerUser(el._id));
            }
          });
        }
      }
    } catch (e: any) {
      setOpenSnackbar(true);
      setNoti({
        code: e.response.status,
        message: e.response.data.error
      });
    }
  };

  const searchBlockPages = React.useCallback(
    _.debounce(async function (params) {
      setLoading(true);
      let response;
      response = await searchPage(params);
      if (response.status === 200) {
        response.data = response.data.filter(
          (el: any) =>
            !listBlock?.data?.map((el: any) => el?.page?.id).includes(el?.id)
        );
        setLoading(false);
      }

      setListBlockUser(response.data);
    }, 800),
    []
  );

  const searchBlockUser = React.useCallback(
    _.debounce(async function (params) {
      setLoading(true);
      let response;

      response = await getFriendUser(meInfo?.id, params, null);
      if (response.status === 200) {
        response.data = response.data.filter(
          (el: any) =>
            !listBlock?.data
              ?.map((el: any) => el?.target_account?.id)
              .includes(el?.id)
        );
        setLoading(false);
      }

      setListBlockUser(response.data);
    }, 800),
    []
  );

  React.useEffect(() => {
    if (keyword && meInfo && Object.keys(meInfo).length) {
      if (item.id === 'block_pages') {
        searchBlockPages({
          keyword: keyword
        });
      } else {
        searchBlockUser({
          keyword: keyword
        });
      }
    } else {
      setListBlockUser([]);
    }
  }, [JSON.stringify(meInfo), keyword]);

  const handleCloseDialogHideBlock = () => {
    handleClose();
    setListBlockUser([]);
  };
  return (
    <BootstrapDialog
      onClose={() => {
        handleCloseDialogHideBlock();
      }}
      aria-labelledby="customized-dialog-title"
      open={open}
      fullWidth
      BackdropProps={modalBackdrop}
    >
      <BootstrapDialogTitle
        id="customized-dialog-title"
        onClose={() => {
          handleCloseDialogHideBlock();
        }}
      >
        <Typography
          style={{ fontWeight: 'bold', fontSize: 20 }}
          textAlign={'center'}
        >
          {item.title}
        </Typography>
      </BootstrapDialogTitle>
      <div
        style={{
          margin: '10px 14px 10px 14px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginRight: 0
        }}
      >
        <div style={{ width: '90%' }}>
          <InputSearch
            keyword={keyword}
            setKeyword={setKeyword}
            label={
              item.id === 'block_pages'
                ? 'Nhập trang bạn muốn chặn'
                : 'Nhập tên một người bạn'
            }
          />
        </div>
      </div>
      <DialogContent>
        <div style={{ margin: '16px 0px 8px 0px' }}>
          <Typography
            style={{ color: '#65676b', fontSize: 14, fontWeight: 500 }}
          >
            KẾT QUẢ TÌM KIẾM
          </Typography>
        </div>
        {loading ? (
          <Loading style={{ marginTop: '10px' }} />
        ) : listBlockUser?.length ? (
          <div style={{ margin: '8px 0px' }}>
            {listBlockUser?.map((el: any, index) => (
              <div
                key={index}
                className={classes.divWrap}
                style={{
                  borderRadius: 10,
                  width: '100%'
                }}
              >
                <div className={classes.divWrapImage}>
                  <div className={classes.boxItem}>
                    <div style={{ width: '60px' }}>
                      <AvatarSocial
                        type="feed"
                        avatarObj={el?.avatar_media}
                        style={{ width: 40, height: 40 }}
                      />
                    </div>
                    &nbsp;&nbsp;
                    <div>
                      <Typography
                        style={{ fontWeight: 500 }}
                        className={classes.lineClamp}
                      >
                        {item.id === 'block_pages' ? el.title : el.display_name}
                      </Typography>
                    </div>
                  </div>
                  <div>
                    <ButtonInherit
                      label="Chặn"
                      action={() => {
                        handlePostUserBlock(item.id, el.id);
                      }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className={classes.wrapNoMedia}>
            <Typography
              style={{ color: '#65676b', fontSize: 15, fontWeight: 500 }}
            >
              {item?.id === 'block_pages'
                ? 'Không tìm thấy trang nào'
                : 'Không tìm thấy người nào'}
            </Typography>
          </div>
        )}
      </DialogContent>
    </BootstrapDialog>
  );
}
