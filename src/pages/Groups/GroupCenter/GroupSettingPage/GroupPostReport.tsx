import { Divider, Typography } from '@mui/material';
import { makeStyles } from '@mui/styles';
import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  blockAndRemovePostGroup,
  deleteReportAndPostGroupApi,
  deleteReportPostGroupApi
} from 'src/apis/socialGroup';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import ButtonOptions from 'src/components/Button/ButtonOptions';
import AvatarSocial from 'src/components/ProfileCardImage/AvatarSocial';
import SocialContent from 'src/components/SocialPost/SocialContent';
import { boxShadow, buttonColor } from 'src/constants/styles';
import { handleTimeShow } from 'src/helpers/string';
import { updateReportPost } from 'src/store/action/socialGroupAction';
import { useTheme } from '@mui/styles';

const useStyles = makeStyles((theme: any) => ({
  root: {
    backgroundColor: theme.palette.background.primary,
    ...boxShadow,
    borderRadius: 10,
    width: '50%',
    padding: 20,
    marginBottom: 20,
    [theme.breakpoints.down('xl')]: {
      width: '70%'
    }
  },
  rootButton: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'flex-end',
    marginTop: 15
  },
  titlePost: {
    display: 'flex',
    alignItems: 'center',
    marginTop: 15
  },
  contentPost: {
    padding: '15px 0'
  }
}));

const GroupPostReport = ({ reportPosts }) => {
  const classes = useStyles();
  const dispatch = useDispatch();
  const [isLoading, setIsLoading] = React.useState(false);
  const [actionSelected, setActionSelected] = React.useState<any>({
    item: {},
    type: ''
  });
  const theme: any = useTheme();
  const groupSelected =
    useSelector((state: any) => state.groupReducer.groupSelected) || {};

  const handleKeepPostReport = async idStatus => {
    try {
      let res = await deleteReportPostGroupApi(groupSelected.id, {
        status_id: idStatus
      });
      if (res.status === 200) {
        setIsLoading(false);
        dispatch(updateReportPost(idStatus));
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeletePostReport = async idStatus => {
    let res = await deleteReportAndPostGroupApi(groupSelected.id, idStatus);
    if (res.status === 200) {
      setIsLoading(false);
      dispatch(updateReportPost(idStatus));
    }
  };

  const handleBlockAndRemovePost = async (idStatus: string) => {
    let response = await blockAndRemovePostGroup(groupSelected.id, {
      status_id: idStatus,
      delete_account: true
    });
    if (response.status === 200) {
      setIsLoading(false);
      dispatch(updateReportPost(idStatus));
    }
  };

  return reportPosts?.map((item: any, index) =>
    item.status ? (
      <div key={index} className={classes.root}>
        <>
          <Typography style={{ marginBottom: 10 }}>
            <b>{item?.account?.display_name}</b> đã báo cáo bài viết này là
            &nbsp;
            <b>{item?.category}</b>
          </Typography>
          <Divider />
          <Typography>
            <div className={classes.titlePost}>
              <AvatarSocial
                type="image"
                avatarObj={item?.status?.account?.avatar_media?.url}
                style={{
                  width: 36,
                  height: 36,
                  margin: 0,
                  marginRight: 15,
                  marginTop: 0
                }}
              />
              <div>
                <b>{item?.status?.account?.display_name}</b>
                <div>{handleTimeShow(item?.status?.created_at)}</div>
              </div>
            </div>
            <SocialContent
              key={`${item?.status?.id}-socialContent`}
              post={item.status}
            />
          </Typography>
          <Divider />
          <div className={classes.rootButton}>
            <div style={{ width: 150, marginRight: '5px' }}>
              <ButtonInherit
                label="Giữ lại"
                action={() => {
                  handleKeepPostReport(item.status.id);
                  setIsLoading(true);
                  setActionSelected({ item: item, type: 'keep' });
                }}
                color={buttonColor.backgroundColor}
                style={{
                  '&:hover': {
                    background: '#7D72DF'
                  }
                }}
                fullWidth
                loading={
                  isLoading &&
                  actionSelected.type === 'keep' &&
                  actionSelected.item.status.id === item.status.id
                    ? true
                    : false
                }
              />
            </div>
            <div style={{ width: 150, marginRight: '5px' }}>
              <ButtonInherit
                fullWidth
                label="Gỡ bài"
                action={() => {
                  handleDeletePostReport(item.status.id);
                  setIsLoading(true);
                  setActionSelected({
                    item: item,
                    type: 'remove'
                  });
                }}
                loading={
                  isLoading &&
                  actionSelected.type === 'remove' &&
                  actionSelected.item.status.id === item.status.id
                    ? true
                    : false
                }
              />
            </div>
            <ButtonOptions
              startIcon={
                <i
                  style={{ fontSize: '16px', marginLeft: '10px' }}
                  className="fa-solid fa-ellipsis"
                ></i>
              }
              style={{
                margin: '0px',
                backgroundColor:
                  theme.palette.mode === 'dark' ? '#4b4b4b' : '#e4e6eb',
                '&:hover': {
                  backgroundColor: 'button.custom.hover'
                }
              }}
              options={[
                {
                  id: 'copy_link',
                  label: 'Sao chép liên kết để chia sẻ với quản trị viên',
                  icon: 'fa-solid fa-copy',
                  description:
                    'Có thể chia sẻ liên kết đã sao chép đến bài viết bị thành viên báo cáo với quản trị viên khác. ',
                  action: () => {
                    var currentURL = new URL(window.location.href);
                    var origin = currentURL.origin;
                    let link = `${origin}/group/${item?.status?.group?.id}/post/${item?.status?.id}`;
                    navigator.clipboard.writeText(link);
                  }
                },
                {
                  id: 'block',
                  label: 'Gỡ bài viết và chặn tác giả',
                  icon: 'fa-solid fa-trash-can',
                  description: 'Từ chối bài viết và chặn tác giả khỏi nhóm.',
                  action: () => {
                    handleBlockAndRemovePost(item.status.id);
                  }
                }
              ]}
            ></ButtonOptions>
          </div>
        </>
      </div>
    ) : null
  );
};

export default GroupPostReport;
