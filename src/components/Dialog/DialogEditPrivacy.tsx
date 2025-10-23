import * as React from 'react';import { styled } from '@mui/material/styles';
import {
  Typography,
  Dialog,
  DialogTitle,
  DialogContent,
  Divider,
  Grid,
  Link
} from '@mui/material';

import { modalBackdrop } from 'src/constants/styles';
import IconButtonOptions from 'src/components/Button/IconButtonOption';
import ButtonInherit from '../Button/ButtonInherit';
import Campaign from '@mui/icons-material/Campaign';
import { getStatusUser, postStatusUser } from 'src/apis/socialUser';
import DialogVisibility from 'src/components/Dialog/DialogPostVisibility';
import { listVisibility } from 'src/constants/common';
import { useTheme } from '@mui/material/styles';

export interface DialogTitleProps {
  id: string;
  children?: React.ReactNode;
  onClose: () => void;
}

export default function DialogEditPrivacy(props) {
  const { open, setOpen } = props;
  const [openVisibility, setOpenVisibility] = React.useState(false);
  const [flag, setFlag] = React.useState('');
  const [dataRoleUser, setDataRoleUser] = React.useState<any>(null);
  const [type, setType] = React.useState<any>('');
  const [visibility, setVisibility] = React.useState(listVisibility[0]);
  const theme = useTheme();

  const handleCloseEdit = () => {
    setOpen(false);
  };

  const fetchStatusUser = async setStateFunction => {
    let response = await getStatusUser();
    if (response.status === 200) {
      setStateFunction(response.data);
    }
  };

  React.useEffect(() => {
    fetchStatusUser(setDataRoleUser);
  }, []);

  React.useEffect(() => {
    if (dataRoleUser && Object.keys(dataRoleUser).length !== 0) {
      postStatusUser(dataRoleUser);
    }
  }, [JSON.stringify(dataRoleUser)]);

  const handleVisibility = key => {
    let visibilitySelected: any = listVisibility?.find(
      (el: any) => el.key === key
    );
    setVisibility(prev => visibilitySelected);

    if (flag === 'friend_list_visibility') {
      setDataRoleUser(prev => ({
        ...prev,
        friend_list_visibility: visibilitySelected.key
      }));
    } else if (flag === 'following_visibility') {
      setDataRoleUser(prev => ({
        ...prev,
        following_visibility: visibilitySelected.key
      }));
    } else if (flag === 'follower_visibility') {
      setDataRoleUser(prev => ({
        ...prev,
        follower_visibility: visibilitySelected.key
      }));
    }
  };

  const listItemPrivacy = [
    {
      id: 1,
      key: 'friend_list_visibility',
      title: 'Danh sách bạn bè',
      subTitle: 'Ai có thể xem danh sách bạn bè của bạn',
      style: { marginTop: '0px' },
      content:
        'Lưu ý: Bạn bè của bạn kiểm soát người có thể xem mối quan hệ bạn bè của họ trên Dòng thời gian của chính họ. Nếu mọi người có thể xem mối quan hệ bạn bè của bạn trên dòng thời gian khác, họ cũng có thể xem trong Bảng tin, phần tìm kiếm và những nơi khác trên Emso. Nếu bạn đặt tùy chọn này thành Chỉ mình tôi, chỉ bạn mới có thể xem danh sách bạn bè đầy đủ của mình trên dòng thời gian. Còn người khác sẽ chỉ nhìn thấy bạn chung.'
    },
    {
      id: 2,
      key: 'following_visibility',
      title: 'Đang theo dõi',
      subTitle: 'Ai có thể xem những người và trang mà bạn theo dõi?',
      style: { marginTop: '30px' },
      content:
        'Lưu ý: Những người mà bạn theo dõi có thể nhìn thấy rằng bạn đang theo dõi họ.'
    },
    {
      id: '3',
      key: 'follower_visibility',
      title: 'Người theo dõi',
      subTitle:
        'Ai có thể xem những người theo dõi trên dòng thời gian của bạn?',
      style: { marginTop: '30px' }
    }
  ];

  const renderLable = item => {
    if (dataRoleUser) {
      if (dataRoleUser[item.key] === 'friend') {
        return 'Bạn bè';
      } else if (dataRoleUser[item.key] === 'private') {
        return 'Riêng tư';
      } else {
        return 'Công khai';
      }
    } else {
      return 'Công khai';
    }
  };

  const renderIcon = item => {
    if (dataRoleUser) {
      if (dataRoleUser[item.key] === 'friend') {
        return 'fa-solid fa-user-friends';
      } else if (dataRoleUser[item.key] === 'private') {
        return 'fa-solid fa-lock';
      } else {
        return 'fa-solid fa-globe-asia';
      }
    } else {
      return 'fa-solid fa-globe-asia';
    }
  };

  return (
    <div style={{ maxWidth: '548px' }}>
      <Dialog
        onClose={() => handleCloseEdit()}
        open={open}
        fullWidth
        BackdropProps={modalBackdrop}
        style={{
          minHeight: '233px',
          top: '-60px',
          padding: '0px 50px',
          marginTop: '100px'
        }}
      >
        <DialogTitle
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}
        >
          <Grid item xs={12}>
            <Typography
              sx={{
                fontSize: '20px',
                fontWeight: '700',
                textAlign: 'center'
              }}
            >
              Chỉnh sửa Quyền riêng tư
            </Typography>
          </Grid>
          <IconButtonOptions
            icon={
              <i
                style={{
                  fontSize: 14,
                  fontWeight: 600,
                  color: theme.palette.mode === 'dark' ? '#e5e5e5' : '#575758'
                }}
                className="fa-light fa-xmark-large"
              ></i>
            }
            action={() => handleCloseEdit()}
            style={{ borderRadius: '50%', width: '36px', marginRight: '0' }}
          />
        </DialogTitle>
        <Divider />
        <DialogContent sx={{ padding: '16px 16px' }}>
          {listItemPrivacy.map((item, index) => (
            <Grid
              container
              spacing={2}
              key={index}
              sx={{
                ...item.style,
                display: ' flex',
                justifyContent: 'space-between'
              }}
            >
              <Grid
                item
                xs={8}
                sx={{
                  paddingTop: '0px !important'
                }}
              >
                <Typography sx={{ fontSize: '17px', fontWeight: '500' }}>
                  {item.title}
                </Typography>
                <Typography sx={{ fontSize: '15px' }}>
                  {item.subTitle}
                </Typography>
                <Typography
                  sx={{ fontSize: '12px', width: '80%', color: '#65676b' }}
                >
                  {item.content}
                </Typography>
              </Grid>
              <Grid
                item
                xs={4}
                sx={{
                  display: 'flex',
                  justifyContent: 'end'
                }}
              >
                <ButtonInherit
                  label={renderLable(item)}
                  style={{
                    fontSize: '15px',
                    height: '36px',
                    width: '140px'
                  }}
                  icon={
                    <i
                      style={{ color: '#606770', fontSize: 16 }}
                      className={`${renderIcon(item)}`}
                    ></i>
                  }
                  action={() => (
                    setOpenVisibility(true),
                    setFlag(item.key),
                    setType('editPrivacy')
                  )}
                />
              </Grid>
            </Grid>
          ))}

          {openVisibility && (
            <DialogVisibility
              open={openVisibility}
              setOpen={setOpenVisibility}
              handleOther={() => setOpen(true)}
              value={
                flag === 'allow_post_status'
                  ? dataRoleUser?.allow_post_status
                  : flag === 'friend_list_visibility'
                  ? dataRoleUser?.friend_list_visibility
                  : flag === 'following_visibility'
                  ? dataRoleUser?.following_visibility
                  : flag === 'follower_visibility'
                  ? dataRoleUser?.follower_visibility
                  : flag === 'allow_tagging'
                  ? dataRoleUser?.allow_tagging
                  : dataRoleUser?.allow_view_tagging
              }
              handleAction={handleVisibility}
              type={type}
            />
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
